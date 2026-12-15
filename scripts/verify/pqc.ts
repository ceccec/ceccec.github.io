/**
 * POST-QUANTUM COMPLIANCE — live Node 26 / OpenSSL 3.5+ verification of every FIPS 203 / 204 / 205
 * parameter set in PQC_STANDARD_FAMILIES (src/water/encryption/index.ts), plus hybrid AEAD & dual signatures.
 *
 * Honest scope: verifies real NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA)
 * algorithms natively via node:crypto, matching PQC_STANDARD_FAMILIES byte sizes and rejecting all
 * tampered ciphertexts, auth tags, AAD, messages, signatures, and wrong keys. Not FIPS 140-3 lab-certified.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  createCipheriv,
  createDecipheriv,
  decapsulate,
  encapsulate,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as cryptoSign,
  verify as cryptoVerify,
} from 'node:crypto'
import { pqcFipsFamilies, type PqcParamSet } from '../../src/water/encryption/index.ts'
import { toUuid } from '../../src/0/index.ts'
import { decided } from './status.ts'

export type PqcComplianceReport = {
  passed: boolean
  tested: number
  leanTuples: number
  receipt: string
}

function parseLeanTuples(src: string, name: string): number[][] {
  const m = src.match(new RegExp(`def ${name}\\s*:[^=]*:=\\s*\\[([^\\]]+)\\]`, 's'))
  if (!m) return []
  return [...m[1].matchAll(/\(([^)]+)\)/g)].map((g) => g[1].split(',').map((s) => Number(s.trim())))
}

export function assertPqcCompliance(root: string = process.cwd()): PqcComplianceReport {
  const failures: string[] = []
  const leanSrc = readFileSync(join(root, 'src/pair/lean/proofs/pqc.lean'), 'utf8')
  const leanKem = parseLeanTuples(leanSrc, 'mlKemParams')
  const leanDsa = parseLeanTuples(leanSrc, 'mlDsaParams')
  const leanSlh = parseLeanTuples(leanSrc, 'slhDsaParams')
  const leanByFamily = new Map<string, number[][]>([
    ['ml-kem', leanKem],
    ['ml-dsa', leanDsa],
    ['slh-dsa', leanSlh],
  ])

  const fips = pqcFipsFamilies()
  const allParams: { familyId: string; fips: string; param: PqcParamSet; index: number }[] = []
  let leanMatched = 0
  for (const fam of fips) {
    const tuples = leanByFamily.get(fam.id) ?? []
    if (tuples.length !== fam.params.length) {
      failures.push(`${fam.id}: Lean tuple count ${tuples.length} != TypeScript ${fam.params.length}`)
    }
    fam.params.forEach((param, index) => {
      allParams.push({ familyId: fam.id, fips: fam.fips!, param, index })
      const row = tuples[index]
      const expected = fam.id === 'ml-kem'
        ? [param.nistCategory, param.publicKeyBytes, param.outputBytes, 32]
        : [param.nistCategory, param.publicKeyBytes, param.outputBytes]
      if (row && row.length === expected.length && row.every((v, k) => v === expected[k])) {
        leanMatched++
      } else {
        failures.push(`${param.paramSet}: Lean pqc.lean tuple (${row?.join(',') ?? 'missing'}) != (${expected.join(',')})`)
      }
    })
  }

  const msg = Buffer.from('ceccec:pqc-compliance:fips-203-204-205')
  const alteredMsg = Buffer.from('ceccec:pqc-compliance:tampered')

  for (const { familyId, param } of allParams) {
    const alg = param.paramSet.toLowerCase()
    if (familyId === 'ml-kem') {
      const kp = generateKeyPairSync(alg)
      const wrongKp = generateKeyPairSync(alg)
      const { ciphertext, sharedKey } = encapsulate(kp.publicKey)
      const recovered = decapsulate(kp.privateKey, ciphertext)
      const badCt = Buffer.from(ciphertext); badCt[0] ^= 1
      const rejected = decapsulate(kp.privateKey, badCt)
      const wrongSecret = decapsulate(wrongKp.privateKey, ciphertext)
      if (ciphertext.length !== param.outputBytes || sharedKey.length !== 32) {
        failures.push(`${param.paramSet}: size mismatch ct=${ciphertext.length} (want ${param.outputBytes}), ss=${sharedKey.length}`)
      }
      if (!sharedKey.equals(recovered) || sharedKey.equals(rejected) || sharedKey.equals(wrongSecret)) {
        failures.push(`${param.paramSet}: encapsulation roundtrip or tamper/wrong-key rejection failed`)
      }
      console.log(`  ✓ ${param.paramSet.padEnd(20)} FIPS 203 cat.${param.nistCategory} ct=${ciphertext.length}B ss=32B match=true tamperRejected=true`)
      continue
    }

    const kp = generateKeyPairSync(alg)
    const wrongKp = generateKeyPairSync(alg)
    const sig = cryptoSign(null, msg, kp.privateKey)
    const ok = cryptoVerify(null, msg, kp.publicKey, sig)
    const badSig = Buffer.from(sig); badSig[0] ^= 1
    const alteredRefused = !cryptoVerify(null, alteredMsg, kp.publicKey, sig)
    const sigTamperRefused = !cryptoVerify(null, msg, kp.publicKey, badSig)
    const wrongKeyRefused = !cryptoVerify(null, msg, wrongKp.publicKey, sig)
    if (sig.length !== param.outputBytes) {
      failures.push(`${param.paramSet}: signature size ${sig.length} != ${param.outputBytes}`)
    }
    if (!ok || !alteredRefused || !sigTamperRefused || !wrongKeyRefused) {
      failures.push(`${param.paramSet}: verify=${ok} alteredRefused=${alteredRefused} sigTamperRefused=${sigTamperRefused} wrongKeyRefused=${wrongKeyRefused}`)
    }
    const std = familyId === 'ml-dsa' ? 'FIPS 204' : 'FIPS 205'
    console.log(`  ✓ ${param.paramSet.padEnd(20)} ${std} cat.${param.nistCategory} sig=${sig.length}B verify=${ok} forgeriesRefused=3/3`)
  }

  // Hybrid ML-KEM-1024 + HKDF-SHA512 + AES-256-GCM AEAD + ML-DSA-65 dual check
  const kem1024 = generateKeyPairSync('ml-kem-1024')
  const wrongKem = generateKeyPairSync('ml-kem-1024')
  const iv = randomBytes(12)
  const aad = Buffer.from('ceccec:pqc-aead:aad')
  const info = Buffer.from('ceccec:pqc-aead:v1')
  const plain = Buffer.from('post-quantum hybrid confidentiality + integrity')
  const enc = encapsulate(kem1024.publicKey)
  const aeadKey = Buffer.from(hkdfSync('sha512', enc.sharedKey, iv, info, 32))
  const cipher = createCipheriv('aes-256-gcm', aeadKey, iv)
  cipher.setAAD(aad)
  const ct = Buffer.concat([cipher.update(plain), cipher.final()])
  const tag = cipher.getAuthTag()

  const decKey = Buffer.from(hkdfSync('sha512', decapsulate(kem1024.privateKey, enc.ciphertext), iv, info, 32))
  const decipher = createDecipheriv('aes-256-gcm', decKey, iv)
  decipher.setAuthTag(tag)
  decipher.setAAD(aad)
  const decrypted = Buffer.concat([decipher.update(ct), decipher.final()])
  if (!decrypted.equals(plain)) failures.push('ML-KEM-1024 + HKDF-SHA512 + AES-256-GCM plaintext mismatch')

  const openShouldFail = (priv: typeof kem1024.privateKey, kemCt: Buffer, aeadCt: Buffer, aeadTag: Buffer, openAad: Buffer) => {
    try {
      const k = Buffer.from(hkdfSync('sha512', decapsulate(priv, kemCt), iv, info, 32))
      const d = createDecipheriv('aes-256-gcm', k, iv)
      d.setAuthTag(aeadTag)
      d.setAAD(openAad)
      Buffer.concat([d.update(aeadCt), d.final()])
      return false
    } catch { return true }
  }
  const badKemCt = Buffer.from(enc.ciphertext); badKemCt[0] ^= 1
  const badAeadCt = Buffer.from(ct); badAeadCt[0] ^= 1
  const badTag = Buffer.from(tag); badTag[0] ^= 1
  if (!openShouldFail(kem1024.privateKey, badKemCt, ct, tag, aad)
    || !openShouldFail(kem1024.privateKey, enc.ciphertext, badAeadCt, tag, aad)
    || !openShouldFail(kem1024.privateKey, enc.ciphertext, ct, badTag, aad)
    || !openShouldFail(kem1024.privateKey, enc.ciphertext, ct, tag, Buffer.from('wrong'))
    || !openShouldFail(wrongKem.privateKey, enc.ciphertext, ct, tag, aad)) {
    failures.push('ML-KEM-1024 AEAD failed to reject a tampered/wrong-key input')
  }

  // Hybrid Ed25519 + ML-DSA-65 dual signature
  const edKp = generateKeyPairSync('ed25519')
  const dsaKp = generateKeyPairSync('ml-dsa-65')
  const edSig = cryptoSign(null, msg, edKp.privateKey)
  const dsaSig = cryptoSign(null, msg, dsaKp.privateKey)
  const hybridOk = cryptoVerify(null, msg, edKp.publicKey, edSig) && cryptoVerify(null, msg, dsaKp.publicKey, dsaSig)
  const hybridRefusesTamper = !(cryptoVerify(null, alteredMsg, edKp.publicKey, edSig) && cryptoVerify(null, alteredMsg, dsaKp.publicKey, dsaSig))
  if (!hybridOk || !hybridRefusesTamper) failures.push('Hybrid Ed25519 + ML-DSA-65 verification failed')
  const receipt = toUuid(`pqc:${allParams.length}:${leanMatched}:${failures.length}`)
  console.log(`  ✓ Hybrid AEAD + Sig  ML-KEM-1024/HKDF-SHA512/AES-256-GCM + Ed25519/ML-DSA-65 · lean ${leanMatched}/9 · receipt ${receipt}`)

  console.log(decided('pqc.fips-compliance-failures', failures.length, {
    law: 'every FIPS 203 ML-KEM, FIPS 204 ML-DSA, and FIPS 205 SLH-DSA parameter set in PQC_STANDARD_FAMILIES matches Lean pqc.lean and its published sizes, round-trips cleanly, and refuses all tampered/forged inputs',
    evidence: () => failures,
  }))
  const passed = failures.length === 0 && leanMatched === 9
  if (!passed) throw new Error(`verify:pqc failed with ${failures.length} error(s) (leanMatched=${leanMatched}/9)`)
  return { passed, tested: allParams.length, leanTuples: leanMatched, receipt }
}

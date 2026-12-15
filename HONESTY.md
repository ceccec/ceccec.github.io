# Honesty Ledger — What Works, What Doesn't

What is verified in this repository, separated from what is not implemented, incomplete, or withdrawn.

## Verified Working

### Quantum Core & Registry
- **Quantum Simulator**: Pure deterministic simulation in `src/0` and `src/quantum` (complex amplitudes, unitary gates, Bloch/Pauli decomposition, Born-rule measurement).
- **Theorem & Gate Surface**: 764 registered theorems (758 carrying executable proofs); `check:types`, `verify:canon`, `verify:claims`, `verify:guards`, `verify:clay`, `verify:clay-cross`, `verify:clay-datasets`, `verify:hashes`, `verify:comments`, `verify:binary`, `verify:figures`, `verify:stabilizer`, and `verify:pqc` pass.
- **Post-Quantum Cryptography (Node 26 / OpenSSL native)**: All 9 NIST FIPS parameter sets pass `npm run verify:pqc` natively via `node:crypto` — FIPS 203 (`ML-KEM-512/768/1024` + `HKDF-SHA512` + `AES-256-GCM` AEAD), FIPS 204 (`ML-DSA-44/65/87`), FIPS 205 (`SLH-DSA-SHA2-128s/192s/256s`), and Hybrid Ed25519 + ML-DSA-65 dual signatures, cross-checked 9/9 against Lean 4 (`src/pair/lean/proofs/pqc.lean`) including negative tamper and forgery controls (`PQC_STANDARD_FAMILIES` in `src/water/encryption`).

### Quantum Algorithms (Scoped Correctly)
- **Grover's Algorithm**: 4/4 tests pass (94.5%, 94.5%, 96.1%, 99.9% success probability on database sizes 8, 8, 16, 32; 4.00x–8.00x speedup measured over classical linear search).
- **Shor's Algorithm**: 4/4 factorizations (15 → 5×3, 21 → 3×7, 33 → 3×11, 77 → 11×7) via period/order finding. Measured slower than classical trial division (0.15x–0.34x): presented as a simulator correctness check only, with no quantum speedup claimed.

### Formal Verification & Publication Metadata
- **Lean 4 Proofs**: 41 standalone Lean 4 files compile without `sorry` or Mathlib (including `pqc.lean`, `entropy_recycle.lean`, and `classical_algebra.lean`); `verify:axiom-ledger` accounts for 639 theorems (524 kernel-only with no axiom, 86 `Quot.sound + propext`, 29 `propext`), and 75 registry theorems are sealed by Lean theorems (`verify:lean-registry` passes).
- **Zenodo Metadata**: `.zenodo.json` (v1.5.1) carries complete metadata and published DOI references (`10.5281/zenodo.21781603`, `10.5281/zenodo.21787144`), checked by `verify:zenodo`.
- **Import & Structure Discipline**: Folder-only imports and ratchet checks enforced by `verify:canon` and `verify:guards`.

## Not Implemented / Out of Scope / Refused

### Cryptography
- **Legacy Toy Lattice KEM (`encodeQuantumLattice` in `src/quantum`)**: Does NOT work as key encapsulation — it returns no private key and cannot recover a shared secret. It is NOT ML-KEM (FIPS 203) and must not be used for cryptography. An earlier draft claim of 5/5 roundtrips measured secret string length rather than secret equality and is withdrawn.
- **Browser Web Crypto PQC**: Pending platform browser Web Crypto API support (currently PQC runs natively on Node 26 / OpenSSL via `verify:pqc`).
- **FIPS 140-3 Accredited Lab Certification**: Not performed here (native software compliance is verified by `verify:pqc`, without accredited physical side-channel lab testing).

### Optimization & Other Algorithms
- **VQE / QAOA / HHL**: Parameter definitions exist without verified closed-loop convergence optimization (`VQE`/`QAOA`) or end-to-end solver verification (`HHL`).

### Scope & Verification Boundaries
- **Clay Millennium Problems**: Lean theorems verify finite involutions and structural correspondence (`verify:clay` / `verify:clay-cross`), NOT proofs of the open Clay Millennium Prize conjectures (`millenniumSolvedByThisFold = 0`).
- **Physical Quantum Hardware**: Simulation runs on classical 64-bit compute (`QPU ≡ CPU ∪ GPU`); physical QPU execution and accredited side-channel testing are not performed here.

## Claims Withdrawn
- "All algorithms empirically validated" — Withdrawn; Shor shows no speedup over classical trial division, and VQE/QAOA/HHL optimization/end-to-end loops are absent.
- "Lattice KEM 5/5 roundtrips" — Withdrawn; length-only check hid missing private-key recovery.
- "Production-ready quantum framework / 92% readiness" — Withdrawn; no benchmark or gate in this repo produces a production-readiness percentage.

**Truth > Structure.** Verified boundaries hold; unbuilt capabilities stay listed as open.

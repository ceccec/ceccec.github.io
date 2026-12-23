import Qpu.Application.Shor.half
import Qpu.Claims.Claim
import Qpu.General.AesGcm
import Qpu.General.HexbitChallenges.handles
import Qpu.General.HexbitChallenges.register
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.qubits
import Qpu.General.Lattice.seed
import Qpu.General.Lms.leaves
import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.Movie.carries
import Qpu.General.Nist.cnsa3_grover_256_restored
import Qpu.General.Program.fold
import Qpu.General.Scope.folded
import Qpu.General.Sha3.capacity
import Qpu.General.Textbook.textbook_harmonics
import Qpu.General.Textbook.textbook_hexbit_gateway_ftl
import Qpu.General.Textbook.textbook_sha256_fips_180_4
import Qpu.General.Thousand.thousand_bits_is_a_thousand
import Qpu.General.Vocabulary.level
import Qpu.Information.Qubit.gateway
import Qpu.Physics.Laureate.holds
import Qpu.Physics.Laureate.work
import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Physics.PhysicalConstant.digits
import Qpu.Processing.QuantumAlgorithm.balanced
import Qpu.Processing.QuantumComputer.Wiring
import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.two
import Qpu.Processing.QuantumProcessor.Layers.key
import Qpu.Processing.Verify.Cost.verify
import Qpu.Processing.Verify.MlKem.of
import Qpu.Processing.Verify.Receipt.sealed
/-! # Qpu.General.Prose.QuantumProcessingCryptoPqc
The prose of `src/quantum/uuid/programs/4/3/a/3/9/a/e/6/index.ts`. Each definition is one sentence, read in TypeScript by its name from prose-index.ts;
`⟦n⟧` marks where the nth computed value goes. -/

namespace Prose

def quantumProcessingCryptoPqc_seed : String := "A seed is ⟦0⟧ bytes as ⟦1⟧ hex digits: keep it, it is the secret key."
def quantumProcessingCryptoPqc_algorithm : String := "algorithm is one of ⟦0⟧, not ⟦1⟧."
def quantumProcessingCryptoPqc_op : String := "pqc takes op, one of ⟦0⟧."
def quantumProcessingCryptoPqc_description : String := "Post-quantum cryptography computed natively by qpu: { op: kem-keygen | kem-decapsulate, seed } and { op: kem-encapsulate, publicKey } for ML-KEM-1024, CNSA 2.0's key establishment, or, with algorithm, ML-KEM-512, ML-KEM-768 or X-Wing (ML-KEM-768 with X25519); { op: dsa-keygen | dsa-sign, seed, message } and { op: dsa-verify, publicKey, message, signature } for ML-DSA-87, CNSA 2.0's signature, or, with algorithm, ML-DSA-44, ML-DSA-65, the twelve SLH-DSA sets (SHA2 and SHAKE at 128, 192 and 256 bits, s and f), or the classical Ed25519 and deterministic ECDSA-P256; the seed is the secret and never leaves the caller unless it sends it."

def quantumProcessingCryptoPqc_hssTypes : String := "an HSS level names an LMS typecode among ⟦0⟧ and an LM-OTS typecode among ⟦1⟧, as RFC 8554 tables 1 and 2 list them (textbook_sha256_fips_180_4)"
def quantumProcessingExamples_showsHss : String := "A stateful hash-based signature as ISO/IEC 14888-4 and NIST SP 800-208 define it (HSS over LMS, RFC 8554): one-time key 0 of an H5 tree signs, the state handed back is 1, and the signature verifies under the public key the same seed gives (textbook_sha256_fips_180_4)."
def quantumProcessingCryptoLms_otsType : String := "LM-OTS typecode ⟦0⟧ is not one of RFC 8554's table 1 (textbook_sha256_fips_180_4)"
def quantumProcessingCryptoLms_lmsType : String := "LMS typecode ⟦0⟧ is not one of RFC 8554's table 2 (textbook_sha256_fips_180_4)"
def quantumProcessingCryptoLms_spent : String := "one-time key ⟦0⟧ is outside 0 to ⟦1⟧: the key is spent, and a stateful signature never signs twice with one one-time key (textbook_sha256_fips_180_4)"
def quantumProcessingCryptoPqc_cnsa3Proposal : String := "The author's draft proposal beyond CNSA 2.0, carried as a proposal and never as conformance, since NSA has published CNSA 2.0 and issued no CNSA 3.0: a key of ⟦0⟧ bits, a sponge capacity of ⟦1⟧, ⟦2⟧ coin patches on the octants, and a Grover floor of ⟦3⟧ bits, every figure derived from the register and none typed (cnsa3_grover_256_restored)."
def quantumProcessingCryptoPqc_cnsa3GroverRestored : String := "Grover halves a ⟦0⟧-bit key to a ⟦1⟧-bit search, and the proposal restores the floor to ⟦0⟧: twice CNSA 2.0's AES-256 floor and half the proposed key, both relations decided together in the kernel rather than stated (cnsa3_grover_256_restored)."
def quantumProcessingCryptoPqc_cnsa3FoldsToQubits : String := "The proposed floor folded through coins is the UUID's own register at twice the hexbit: ⟦0⟧ digits of ⟦1⟧ qubits, less the version hexbit and the two gateway bits, leave ⟦2⟧ qubits where the UUID leaves ⟦3⟧, the fold balanced debit for credit and sealed under its own address (textbook_hexbit_gateway_ftl)."
def quantumProcessingCryptoPqc_cnsa3Capacity : String := "Each of ⟦0⟧ handles carries ⟦1⟧ qubits, so the proposal holds ⟦2⟧ against the UUID's ⟦3⟧, exactly double, and that is the ground of its case for constrained devices: a doubled floor that stays addressable, rather than a longer key that does not (textbook_hexbit_gateway_ftl)."
def quantumProcessingCryptoPqc_cnsa3Contribution : String := "The proposal is the author's own work under CC-BY-NC-ND-4.0, not a standard and not free of licence; the a432 harmonic default it carries is free under attribution, its key halving to ⟦0⟧, ⟦1⟧, ⟦2⟧, ⟦3⟧ and ⟦4⟧ as the kernel decides, and donations supporting the free contributions to society are welcome at the wallet the donation door names (textbook_harmonics)."
end Prose

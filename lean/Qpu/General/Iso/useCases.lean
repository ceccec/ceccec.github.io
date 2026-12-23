import Qpu.Application.Grover.grover_all
import Qpu.Application.Qaoa.qaoa_all
import Qpu.General.Iso.vocabulary
import Qpu.General.Lattice.n
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.qubits
import Qpu.General.Lattice.seed
import Qpu.General.Textbook.textbook_market_iso_4217
import Qpu.General.Textbook.textbook_sha256_fips_180_4
import Qpu.General.Textbook.textbook_signature_over_digest
import Qpu.General.Textbook.textbook_simon
import Qpu.General.Textbook.textbook_teleport_three_qubits
import Qpu.General.Textbook.textbook_trotter
import Qpu.General.Textbook.textbook_uuid_core
import Qpu.General.Textbook.textbook_vqe
import Qpu.General.Textbook.textbook_xeb
import Qpu.Processing.QuantumAlgorithm.grover
import Qpu.Processing.Verify.Cost.verify

namespace Iso

def useCases : List (String × String × Lean.Name × String × String) :=
  [ (vocabulary, "quantum simulation", ``textbook_trotter, "algorithm", "{\"name\":\"trotter\",\"theta\":1,\"qasm\":true}")
  , (vocabulary, "quantum machine learning", ``textbook_vqe, "algorithm", "{\"name\":\"vqe\",\"steps\":20,\"qasm\":true}")
  , (vocabulary, "sampling algorithm", ``textbook_xeb, "algorithm", "{\"name\":\"xeb\",\"qubits\":4,\"depth\":12,\"qasm\":true}")
  , (vocabulary, "optimization", ``qaoa_all, "algorithm", "{\"name\":\"qaoa\",\"nodes\":12,\"qasm\":true}")
  , (vocabulary, "linear systems solving", ``Vocabulary.linear_system_solved, "verify", "{\"theorem\":\"Vocabulary.linear_system_solved\"}")
  , (vocabulary, "search algorithm", ``grover_all, "algorithm", "{\"name\":\"grover\",\"qubits\":2,\"qasm\":true}")
  , (vocabulary, "hidden subgroup", ``textbook_simon, "algorithm", "{\"name\":\"simon\",\"qubits\":2,\"qasm\":true}")
  , (vocabulary, "boson sampling", ``Vocabulary.bosons_bunch, "verify", "{\"theorem\":\"Vocabulary.bosons_bunch\"}")
  , (vocabulary, "quantum communication", ``textbook_teleport_three_qubits, "algorithm", "{\"name\":\"teleportation\",\"qasm\":true}")
  , (vocabulary, "quantum cryptography", ``Vocabulary.key_sifting, "verify", "{\"theorem\":\"Vocabulary.key_sifting\"}")
  , (vocabulary, "quantum sensor", ``Vocabulary.sensing_gain, "textbook", "{\"evaluate\":{\"theorem\":\"Vocabulary.sensing_gain\",\"values\":{\"n\":\"1\"}}}")
  , (vocabulary, "quantum sensing", ``Vocabulary.sensing_gain, "textbook", "{\"evaluate\":{\"theorem\":\"Vocabulary.sensing_gain\",\"values\":{\"n\":\"1\"}}}")
  , ("ISO 4217", "currency exchange rates", ``textbook_market_iso_4217, "currency", "{\"op\":\"market\"}")
  , ("ISO/IEC 9834-8", "a text addressed by its UUID", ``textbook_uuid_core, "seal", "{\"text\":\"sku 42\"}")
  , ("ISO/IEC 10118-3:2018", "a text hashed by SHA-256", ``textbook_sha256_fips_180_4, "seal", "{\"text\":\"nist\",\"fips180\":true}")
  , ("ISO/IEC 14888-1:2008", "a digital signature with appendix", ``textbook_signature_over_digest, "seal", "{\"text\":\"qpu\",\"sign\":{\"algorithm\":\"ML-DSA-65\",\"seed\":\"0707070707070707070707070707070707070707070707070707070707070707\"}}") ]



end Iso

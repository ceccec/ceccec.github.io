import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.Processing.QuantumGate.X

namespace Config

def pqcAlgorithms : List String :=
  [ "X-Wing", "ML-KEM-512", "ML-KEM-768", "ML-KEM-1024"
  , "ML-DSA-44", "ML-DSA-65", "ML-DSA-87"
  , "SLH-DSA-SHA2-128s", "SLH-DSA-SHA2-128f", "SLH-DSA-SHA2-192s", "SLH-DSA-SHA2-256s"
  , "SLH-DSA-SHA2-192f", "SLH-DSA-SHA2-256f"
  , "SLH-DSA-SHAKE-128s", "SLH-DSA-SHAKE-128f", "SLH-DSA-SHAKE-192s", "SLH-DSA-SHAKE-192f", "SLH-DSA-SHAKE-256s", "SLH-DSA-SHAKE-256f" ]

-- The NSA Commercial National Security Algorithm Suite 2.0: ML-KEM-1024 (FIPS 203) to establish keys, ML-DSA-87
-- (FIPS 204) to sign, LMS and XMSS (NIST SP 800-208) to sign firmware and software, AES-256 to encrypt, and SHA-384 or
-- SHA-512 to hash. An algorithm not in this list is outside the suite.

end Config

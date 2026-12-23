import Qpu.Processing.QuantumGate.X
import Qpu.Processing.QuantumGate.two

namespace Config

def acvpTestedBy : List (String × String × String × String) :=
  [ ("ML-DSA", "mode", "sigGen", "sigVer"), ("SLH-DSA", "mode", "sigGen", "sigVer"), ("EDDSA", "mode", "sigGen", "sigVer")
  , ("ML-KEM", "function", "encapsulation", "decapsulation"), ("ACVP-AES-GCM", "direction", "encrypt", "decrypt")
  , ("ECDSA", "mode", "sigGen", "sigVer"), ("LMS", "mode", "sigGen", "sigVer")
  , ("X-WING", "function", "encapsulation", "decapsulation") ]

-- The two Lean prover duality poles carried as product variants on every theorem product: primal (constructive proof acceptance) and dual (contrapositive refutation rejection).

end Config

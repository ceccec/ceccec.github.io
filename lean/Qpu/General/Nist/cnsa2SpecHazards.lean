import Qpu.Processing.QuantumAlgorithm.grover
import Qpu.Processing.QuantumProcessor.Layers.key

namespace Nist

/-- The six specification-inherent hazard probe identifiers covered by CNSA 2.0 self-auditing. -/
def cnsa2SpecHazards : List String :=
  [ "ml-kem-1024-dfr-spec-hazard"
  , "ml-dsa-87-hedged-fault-mitigation"
  , "hss-lms-xmss-stateful-ots-hazard"
  , "aes-256-gcm-nonce-reuse-forbidden-attack"
  , "aes-256-grover-key-halving"
  , "sha-384-512-length-extension-hazard" ]


end Nist

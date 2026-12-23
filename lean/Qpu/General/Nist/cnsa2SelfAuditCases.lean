import Qpu.General.Lattice.seed
import Qpu.Processing.QuantumAlgorithm.grover
import Qpu.Processing.QuantumProcessor.Layers.key

namespace Nist

/-- The sixteen self-auditing CNSA 2.0 vulnerability and spec-hazard probe identifiers. -/
def cnsa2SelfAuditCases : List String :=
  [ "ml-kem-1024-ek-modulus-overflow"
  , "ml-kem-1024-dk-hash-tamper"
  , "ml-kem-1024-fo-implicit-reject"
  , "ml-kem-1024-dfr-spec-hazard"
  , "ml-dsa-87-context-overflow"
  , "ml-dsa-87-hedged-fault-mitigation"
  , "ml-dsa-87-hint-and-length-forgery"
  , "hss-lms-xmss-stateful-ots-hazard"
  , "slh-dsa-256-context-seed-refusal"
  , "aes-256-gcm-nonce-reuse-forbidden-attack"
  , "aes-256-gcm-tag-aad-weak-key"
  , "aes-256-grover-key-halving"
  , "sha-384-512-length-extension-hazard"
  , "cnsa2-hndl-classical-downgrade"
  , "qfs-binding0-secret-boundary"
  , "cnsa2-div-zero-double-torus-closure" ]


end Nist

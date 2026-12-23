import Qpu.General.Hybrid.hybrid
import Qpu.Processing.QuantumAlgorithm.grover
import Qpu.Processing.QuantumProcessor.Layers.key

namespace Nist

/-- The eight CNSA 3.0 coin-addressed patches closing every preserved CNSA 2.0 hazard and enforcing 122-qubit coin sealing. -/
def cnsa3CoinPatches : List (String × String) :=
  [ ("coin-siv-deterministic-nonce", "aes-256-gcm-nonce-reuse-forbidden-attack")
  , ("coin-stateless-slh-dsa-256-merkle", "hss-lms-xmss-stateful-ots-hazard")
  , ("coin-hedged-dual-witness-mldsa87", "ml-dsa-87-hedged-fault-mitigation")
  , ("coin-sponge-sha3-512-shake256", "sha-384-512-length-extension-hazard")
  , ("coin-hybrid-kem-rekey-envelope", "ml-kem-1024-dfr-spec-hazard")
  , ("coin-512bit-cascade-grover-256", "aes-256-grover-key-halving")
  , ("coin-122qubit-rfc9562-seal", "qfs-binding0-secret-boundary")
  , ("coin-zero-downgrade-agency-csaf", "cnsa2-hndl-classical-downgrade") ]


end Nist

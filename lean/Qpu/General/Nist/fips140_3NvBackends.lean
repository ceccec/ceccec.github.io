
namespace Nist

/-- The five NV monotonic counter backends with honest hardware-backing flags. -/
def fips140_3NvBackends : List (String × Bool) :=
  [ ("tpm2-nv", true)
  , ("pkcs11-hsm", true)
  , ("kmip-2.1", true)
  , ("cloudflare-durable-object-nv", false)
  , ("memory-test-nv", false) ]


end Nist

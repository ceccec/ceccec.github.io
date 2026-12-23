
namespace Nist

/-- The sixteen deterministic Known-Answer / Cryptographic Algorithm Self-Tests executed at power-up. -/
def fips140_3CastAlgorithms : List String :=
  [ "SHA-256"
  , "SHA-384"
  , "SHA-512"
  , "SHA3-256"
  , "SHA3-512"
  , "SHAKE-256"
  , "HMAC-SHA-256"
  , "HMAC-SHA-384"
  , "HMAC-SHA-512"
  , "AES-256-GCM"
  , "ML-KEM-1024"
  , "ML-DSA-87"
  , "SLH-DSA-SHA2-256s"
  , "LMS-HSS"
  , "HMAC-DRBG-SHA-384"
  , "SP800-90B-RCT-APT" ]


end Nist


namespace Nist

/-- Cryptographic services are only permitted in `OPERATIONAL_APPROVED`. -/
def fips140_3CryptoAllowed (state : String) : Bool :=
  state == "OPERATIONAL_APPROVED"


end Nist

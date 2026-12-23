import Qpu.General.Lattice.crypto

namespace Nist

/-- The four ISO/IEC 19790 operator roles. -/
def fips140_3Roles : List String :=
  [ "crypto-officer", "user", "maintenance", "unauthenticated" ]


end Nist

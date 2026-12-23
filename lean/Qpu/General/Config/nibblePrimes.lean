import Qpu.General.Sha2

namespace Config

/-- The primes a hexadecimal digit can hold: the primes below sixteen. -/
def nibblePrimes : List Nat := (List.range 16).filter isPrime



end Config

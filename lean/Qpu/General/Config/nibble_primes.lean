import Qpu.General.Config.nibblePrimes

namespace Config

/-- The primes below sixteen are these six. -/
theorem nibble_primes : nibblePrimes = [2, 3, 5, 7, 11, 13] := by decide

end Config

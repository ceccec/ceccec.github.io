import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- Every natural number is its quotient times the frame plus its cell, so the frame loses nothing of it, by
`Nat.div_add_mod'`. -/
theorem merkaba_fits (n : Nat) : n / (6 * 7) * (6 * 7) + n % (6 * 7) = n := Nat.div_add_mod' n (6 * 7)

end Qpu.Harmonic

import Qpu.General.Advantage.two_pow_le_space
import Qpu.Physics.Laureate.space

namespace Advantage

/-- The reads are always fewer than the space holds: reading by address beats walking, whatever the sides. -/
theorem reads_lt_space (sizes : List Nat) (h : ∀ s ∈ sizes, 2 ≤ s) : sizes.length < space sizes :=
  Nat.lt_of_lt_of_le Nat.lt_two_pow_self (two_pow_le_space sizes h)

end Advantage

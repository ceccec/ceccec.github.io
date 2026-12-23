import Qpu.General.Sha3.b

namespace Nist

/-- A cross-verification meet verified by both doors cannot exceed the minimum verified by either door. -/
theorem honesty_cross_meet_le (a b m : Nat) (h1 : m ≤ a) (h2 : m ≤ b) : m ≤ min a b :=
  Nat.le_min.mpr ⟨h1, h2⟩

end Nist

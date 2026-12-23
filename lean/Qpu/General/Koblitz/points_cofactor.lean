import Qpu.General.Koblitz.points

namespace Koblitz

/-- The point count is divisible by the cofactor 4 on every curve, as the standard's cofactor requires. -/
theorem points_cofactor : points 233 % 4 = 0 ∧ points 283 % 4 = 0 ∧ points 409 % 4 = 0 ∧ points 571 % 4 = 0 := by decide +kernel

end Koblitz

import Qpu.General.Koblitz.points

namespace Koblitz

/-- The point counts satisfy Hasse's bound, (points - 2^m - 1)^2 ≤ 4 · 2^m, on every curve. -/
theorem points_hasse : ((points 233 : Int) - 2 ^ 233 - 1) ^ 2 ≤ 4 * 2 ^ 233 ∧ ((points 283 : Int) - 2 ^ 283 - 1) ^ 2 ≤ 4 * 2 ^ 283 ∧ ((points 409 : Int) - 2 ^ 409 - 1) ^ 2 ≤ 4 * 2 ^ 409 ∧ ((points 571 : Int) - 2 ^ 571 - 1) ^ 2 ≤ 4 * 2 ^ 571 := by decide +kernel

end Koblitz

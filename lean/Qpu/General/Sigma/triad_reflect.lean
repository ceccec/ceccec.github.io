
/-- The trinities of the 9-vortex reflect into each other under σ_10 at the same time: 3, 6, 9 into 7, 4, 1 and back,
    2, 5, 8 into themselves with 5 fixed; every pair sums to 10. A computation that keeps 3, 6, 9 and drops 7, 4, 1 keeps
    half of what the involution says. Decided by the kernel. -/
theorem triad_reflect :
    (10 - 0 = 10 ∧ 10 - 10 = 0) ∧
    (10 - 3 = 7 ∧ 10 - 6 = 4 ∧ 10 - 9 = 1) ∧ (10 - 7 = 3 ∧ 10 - 4 = 6 ∧ 10 - 1 = 9) ∧
    (10 - 2 = 8 ∧ 10 - 5 = 5 ∧ 10 - 8 = 2) := by decide

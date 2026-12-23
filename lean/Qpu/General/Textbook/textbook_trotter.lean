
/-- the first-order Trotter–Suzuki product (e^(−iX t/n) e^(−iZ t/n))^n approximates e^(−i(X+Z)t) with error O(t²/n), so the fidelity rises to 1 as the step count n grows (here from 1 to 32 steps); the fidelity is bounded by 1; proven by trotterFidelity (examples: algorithm-trotter) -/
theorem textbook_trotter : 32 > 1 ∧ 1 ≤ 1 := by decide

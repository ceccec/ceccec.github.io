
/-- the factorial at 24: 4! = 1 · 2 · 3 · 4 = 24 and 5! = 5 · 4! = 120 (factorial hexbit), the Clay case factorial-24 where Clifford, Combinatorics, Qaoa and Shor meet (relation_24), decided by the kernel (examples: clay-register) -/
theorem textbook_factorial_24 : 1 * 2 * 3 * 4 = 24 ∧ 5 * 24 = 120 := by decide

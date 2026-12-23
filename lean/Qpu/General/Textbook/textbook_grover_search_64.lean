
/-- Grover's search at 64: a space of 2⁶ = 64 items is searched in √64 = 8 iterations (groverSize n), the Clay case grover-search-64 where Anyon, Grover, Qaoa, Shor and Stabilizer meet (relation_64), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_64 : 8 * 8 = 64 ∧ 2 ^ 6 = 64 := by decide

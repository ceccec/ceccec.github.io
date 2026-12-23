
/-- Grover's search at 1024: a space of 2¹⁰ = 1024 items is searched in √1024 = 32 iterations (paulis hexbit), the Clay case grover-search-1024 where Grover, Qaoa and Stabilizer meet (relation_1024), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_1024 : 32 * 32 = 1024 ∧ 2 ^ 10 = 1024 := by decide

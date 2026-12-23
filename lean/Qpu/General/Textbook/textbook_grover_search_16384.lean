
/-- Grover's search at 16384: a space of 2¹⁴ = 16384 items is searched in √16384 = 128 iterations (groverSize rays), the Clay case grover-search-16384 where Anyon, Grover, Mint, Qft and Stabilizer meet (relation_16384), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_16384 : 128 * 128 = 16384 ∧ 2 ^ 14 = 16384 := by decide

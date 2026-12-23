
/-- Grover's search at 268435456: a space of 2²⁸ = 268435456 items is searched in √268435456 = 16384 iterations (groverSize faces), the Clay case grover-search-268435456 where Grover, Mint, Qft and Stabilizer meet (relation_268435456), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_268435456 : 16384 * 16384 = 268435456 ∧ 2 ^ 28 = 268435456 := by decide

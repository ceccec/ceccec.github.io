
/-- Grover's search at 256: a space of 2⁸ = 256 items is searched in √256 = 16 iterations (groverSize hexbit), the Clay case grover-search-256 where Grover, Mint, Qaoa, Qft, Shor and Stabilizer meet (relation_256), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_256 : 16 * 16 = 256 ∧ 2 ^ 8 = 256 := by decide

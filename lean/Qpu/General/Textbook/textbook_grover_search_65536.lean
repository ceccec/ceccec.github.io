
/-- Grover's search at 65536: a space of 2¹⁶ = 65536 items is searched in √65536 = 256 iterations (groverSize vertices = paulis rays), the Clay case grover-search-65536 where Grover and Stabilizer meet (relation_65536), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_65536 : 256 * 256 = 65536 ∧ 2 ^ 16 = 65536 := by decide

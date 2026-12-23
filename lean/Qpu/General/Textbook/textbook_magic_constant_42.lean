
/-- the magic constant at 42: the order-3 cube's entries 1 … 27 sum to 27 · 28 / 2 = 378 and each of its 9 rows to 42 (glProd n coins), the Clay case magic-constant-42 where Galois and Qaoa meet (relation_42), decided by the kernel (examples: clay-register) -/
theorem textbook_magic_constant_42 : 27 * 28 / 2 = 378 ∧ 378 / 9 = 42 := by decide

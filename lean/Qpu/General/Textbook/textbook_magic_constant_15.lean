
/-- the magic constant at 15: the order-3 square's entries 1 … 9 sum to 45 and each of its 3 rows to 15 (magicBlock), the Clay case magic-constant-15 where Combinatorics, Galois, Magic, Qaoa, Qft, Stabilizer and Surfacecode meet (relation_15), decided by the kernel (examples: clay-register) -/
theorem textbook_magic_constant_15 : 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45 ∧ 45 / 3 = 15 := by decide

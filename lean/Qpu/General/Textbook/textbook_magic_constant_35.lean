
/-- the magic cubic at 35: C(7, 3) = C(7, 4) = 35 (magicCubic = plane + rays), the Clay case magic-constant-35 where Combinatorics, Magic, Mint and Qaoa meet (relation_35), decided by the kernel (examples: clay-register) -/
theorem textbook_magic_constant_35 : Nat.choose 7 3 = 35 ∧ Nat.choose 7 4 = 35 := by decide

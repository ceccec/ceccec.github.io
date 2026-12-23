
/-- Pascal's rule at 28: C(8, 2) = 28 = C(7, 1) + C(7, 2) = 7 + 21, the Clay case pascal-rule-28 where Combinatorics, Lattice, Mint, Qaoa, Qft and Shor meet (relation_28), decided by the kernel (examples: clay-register) -/
theorem textbook_pascal_rule_28 : Nat.choose 8 2 = 28 ∧ 28 = 7 + 21 := by decide

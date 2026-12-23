
/-- Pascal's rule at 21: C(7, 2) = 21 = C(6, 1) + C(6, 2) = 6 + 15, the Clay case pascal-rule-21 where Anyon, Combinatorics, Mint, Qaoa and Shor meet (relation_21), decided by the kernel (examples: clay-register) -/
theorem textbook_pascal_rule_21 : Nat.choose 7 2 = 21 ∧ 21 = 6 + 15 := by decide

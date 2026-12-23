
/-- Pascal's rule at 35: C(7, 3) = 35 = C(6, 2) + C(6, 3) = 15 + 20, the Clay case pascal-rule-35 where Combinatorics, Magic, Mint and Qaoa meet (relation_35), decided by the kernel (examples: clay-register) -/
theorem textbook_pascal_rule_35 : Nat.choose 7 3 = 35 ∧ 35 = 15 + 20 := by decide

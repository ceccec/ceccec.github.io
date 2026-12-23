
/-- Pascal's rule at 56: C(8, 3) = 56 = C(7, 2) + C(7, 3) = 21 + 35, the Clay case pascal-rule-56 where Combinatorics, Mint and Qaoa meet (relation_56), decided by the kernel (examples: clay-register) -/
theorem textbook_pascal_rule_56 : Nat.choose 8 3 = 56 ∧ 56 = 21 + 35 := by decide


/-- the tail is forty-eight bits, and no declared reading of it reaches past that: three sixteens, one forty-eight
and two twenty-fours fill it exactly, while a handle of thirty-two bits and a colour of twenty-four stop inside it -/
theorem textbook_qfs_bonus_within :
    3 * 16 = 48 ∧ 1 * 48 = 48 ∧ 2 * 24 = 48 ∧ 1 * 32 ≤ 48 ∧ 1 * 24 ≤ 48 := by decide

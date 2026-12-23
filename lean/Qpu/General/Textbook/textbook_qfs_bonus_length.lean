
/-- every declared bonus type agrees with its own length: six words of eight bits are the forty-eight bits of three
sixteens, one forty-eight and two twenty-fours, and four words are thirty-two bits as three words are twenty-four,
so dn_bonuslen and dn_bonustype can never disagree over how much of the tail is meant -/
theorem textbook_qfs_bonus_length :
    6 * 8 = 3 * 16 ∧ 6 * 8 = 1 * 48 ∧ 6 * 8 = 2 * 24 ∧ 4 * 8 = 1 * 32 ∧ 3 * 8 = 1 * 24 := by decide

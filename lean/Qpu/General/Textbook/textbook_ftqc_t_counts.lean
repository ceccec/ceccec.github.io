
/-- the six circuits cost 68 T gates: the QFT two controlled-S at three, Grover one Toffoli at seven, teleportation one T, Shor seven controlled-S at three, QAOA twelve T, the repetition cycle three Toffolis at seven (examples: ftqc-all) -/
theorem textbook_ftqc_t_counts : 2 * 3 + 1 * 7 + 1 * 1 + 7 * 3 + 12 * 1 + 3 * 7 = 68 := by decide

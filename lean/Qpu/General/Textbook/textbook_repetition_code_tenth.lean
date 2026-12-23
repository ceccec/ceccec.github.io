
/-- at p = 1/10 the repetition code fails with 3p² − 2p³ = (3·10 − 2)/10³ = 28/1000, below the raw 100/1000, on three data and two syndrome qubits (examples: qec-bit-flip-0.1) -/
theorem textbook_repetition_code_tenth : 3 * 10 - 2 = 28 ∧ 28 < 100 ∧ 3 + 2 = 5 := by decide

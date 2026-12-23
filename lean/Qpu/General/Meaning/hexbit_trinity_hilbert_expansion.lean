import Qpu.General.Meaning.mint_eq_two_pow
import Qpu.General.Mint.mint

/-- Every 3-qubit GHZ trinity spans `mint 3 = 2 ^ 3` Hilbert-space amplitudes and every 4-qubit hexbit spans
`mint 4 = 2 ^ 4` amplitudes (`mint_eq_two_pow`, `Nat.lt_succ_self`). -/
theorem hexbit_trinity_hilbert_expansion :
    mint 3 = 2 ^ 3 ∧ mint 4 = 2 ^ 4 ∧ 3 < 4 :=
  ⟨mint_eq_two_pow 3, mint_eq_two_pow 4, Nat.lt_succ_self 3⟩

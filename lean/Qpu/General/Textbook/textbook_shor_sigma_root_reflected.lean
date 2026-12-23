import Qpu.General.Textbook.textbook_shor_sigma_root

/-- textbook_shor_sigma_root reflected by its shape, conjunction (examples: algorithm-shor-91, clay-relation-rsa) -/
@[reflection] theorem textbook_shor_sigma_root_reflected (N x : Nat) (h : N ∣ (x - 1) * (x + 1)) (h1 : ¬ N ∣ x - 1) (h2 : ¬ N ∣ x + 1) : ((1) ≠ (Nat.gcd (x - 1) N)) ∧ ((N) ≠ (Nat.gcd (x - 1) N)) := ⟨Ne.symm (textbook_shor_sigma_root N x h h1 h2).1, Ne.symm (textbook_shor_sigma_root N x h h1 h2).2⟩

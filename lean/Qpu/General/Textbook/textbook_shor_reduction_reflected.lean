import Qpu.General.Textbook.textbook_shor_reduction

/-- textbook_shor_reduction reflected by its shape, conjunction (examples: algorithm-shor-reduction, algorithm-shor-beyond-bound) -/
@[reflection] theorem textbook_shor_reduction_reflected (N a s : Nat) (h : a ^ (2 * s) ≡ 1 [MOD N]) (ha : 1 ≤ a ^ s) (h1 : ¬ N ∣ a ^ s - 1) (h2 : ¬ N ∣ a ^ s + 1) : ((1) ≠ (Nat.gcd (a ^ s - 1) N)) ∧ ((N) ≠ (Nat.gcd (a ^ s - 1) N)) := ⟨Ne.symm (textbook_shor_reduction N a s h ha h1 h2).1, Ne.symm (textbook_shor_reduction N a s h ha h1 h2).2⟩

import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_unlimited_qubits

/-- textbook_unlimited_qubits reflected by its shape (examples: processor-unlimited, circuit-unlimited, echo-unlimited, match-unlimited, prose-unlimited, seal-unlimited, verify-unlimited, stripe-unlimited, fold-unlimited, repository-unlimited) -/
@[reflection] theorem textbook_unlimited_qubits_reflected (q : Nat) (σ : Nat) (hσ0 : (q + 1) ≤ σ) : (σ - (q + 1) < σ - (q)) ∧ (σ - (2 * 2 ^ q) = σ - (2 ^ (q + 1))) := ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_unlimited_qubits q).1 hσ0) (textbook_unlimited_qubits q).1, congrArg (σ - ·) (Eq.symm (textbook_unlimited_qubits q).2)⟩

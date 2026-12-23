import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_witness_states

/-- textbook_witness_states reflected by its shape (examples: match-witness-p-np, match-witness-planck, match-witness-planck-value, match-witness-negation, match-witness-willow, match-witness-willow-wrong, match-search-witnessed, chat-witness-planck, chat-witness-computed, match-witness-loose) -/
@[reflection] theorem textbook_witness_states_reflected (present missing contradicted witnesses : Nat) (h : present + missing + contradicted = witnesses) (k : missing + contradicted = 0) (σ : Nat) : (σ - (witnesses) = σ - (present)) ∧ (σ - (0) = σ - (contradicted)) ∧ (σ - (0) = σ - (missing)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_witness_states present missing contradicted witnesses h k).1), congrArg (σ - ·) (Eq.symm (textbook_witness_states present missing contradicted witnesses h k).2.1), congrArg (σ - ·) (Eq.symm (textbook_witness_states present missing contradicted witnesses h k).2.2)⟩

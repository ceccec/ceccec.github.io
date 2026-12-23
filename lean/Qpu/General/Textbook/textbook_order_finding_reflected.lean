import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_order_finding

/-- textbook_order_finding reflected by its shape (examples: algorithm-discover, algorithm-order, algorithm-factor-find) -/
@[reflection] theorem textbook_order_finding_reflected (N : Nat) (x : ZMod N) : ((1) = (x ^ orderOf x)) ∧ (∀ k, ¬ (x ^ k ≠ 1) → ¬ ((0 < k) ∧ (k < orderOf x))) := ⟨Eq.symm (textbook_order_finding N x).1, fun k => fun hc hh => hc (((textbook_order_finding N x).2 k) hh.1 hh.2)⟩

import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.MachineLearning.CausalInference.ordered_edge
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 7. Along a directed path in an ordered graph every later vertex is above the first. -/
theorem path_lt {g : Dag} (h : g.ordered = true) (a : Nat) (l : List Nat)
    (hp : g.path (a :: l) = true) : ∀ b ∈ l, a < b := by
  induction l generalizing a with
  | nil => intro b hb; cases hb
  | cons c rest ih =>
    intro b hb
    have h1 := (Bool.and_eq_true _ _).mp hp
    have hac : a < c := (ordered_edge h (decide_eq_true_iff.mp h1.1)).1
    cases List.mem_cons.mp hb with
    | inl hbc => subst hbc; exact hac
    | inr hbr => exact Nat.lt_trans hac (ih c h1.2 b hbr)

end Qpu.CausalInference

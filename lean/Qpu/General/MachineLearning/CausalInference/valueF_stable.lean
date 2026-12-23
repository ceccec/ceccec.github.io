import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.parents_lt
import Qpu.General.MlDsa.omega

namespace Qpu.CausalInference

/-- Theorem 12. In an ordered model the fuel does not matter once it exceeds the variable. -/
theorem valueF_stable {m : Scm} (h : m.ordered = true) (u : Nat → Nat) :
    ∀ (f₁ v : Nat), v < f₁ → ∀ f₂, v < f₂ → m.valueF u f₁ v = m.valueF u f₂ v := by
  intro f₁
  induction f₁ with
  | zero => intro v hv; exact absurd hv (Nat.not_lt_zero v)
  | succ f ih =>
    intro v hv f₂ hv₂
    cases f₂ with
    | zero => exact absurd hv₂ (Nat.not_lt_zero v)
    | succ f' =>
      simp only [Scm.valueF]
      congr 1
      apply List.map_congr_left
      intro p hp
      have hpv : p < v := parents_lt h hp
      exact ih p (by omega) f' (by omega)

end Qpu.CausalInference

import Qpu.General.MachineLearning.ExplainableAI.rollout
import Qpu.General.MachineLearning.ExplainableAI.sum_smul
import Qpu.General.MachineLearning.ExplainableAI.sum_vadd

namespace Qpu.Xai

/-- **Rollout preserves normalisation**: if every row of `B` sums to `T`, the rolled
row sums to `(Σ a) · T`. -/
theorem sum_rollout (a : List Nat) (B : List (List Nat)) (T : Nat)
    (hB : ∀ r ∈ B, r.sum = T) (hl : a.length ≤ B.length) :
    (rollout a B).sum = a.sum * T := by
  induction a generalizing B with
  | nil => simp [rollout]
  | cons a as ih =>
    cases B with
    | nil => simp at hl
    | cons r rs =>
      simp only [List.length_cons, Nat.add_le_add_iff_right] at hl
      rw [rollout, sum_vadd, sum_smul, hB r (List.mem_cons_self), List.sum_cons, Nat.add_mul]
      rw [ih rs (fun r' h' => hB r' (List.mem_cons_of_mem r h')) hl]

end Qpu.Xai

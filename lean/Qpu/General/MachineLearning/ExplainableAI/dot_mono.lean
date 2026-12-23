import Qpu.General.MachineLearning.ExplainableAI.Le
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

theorem dot_mono (w x y : List Int) (hw : ∀ a ∈ w, 0 ≤ a) (hxy : Le x y) :
    dot w x ≤ dot w y := by
  induction w generalizing x y with
  | nil => simp [dot]
  | cons a as ih =>
    cases x with
    | nil => cases y with
      | nil => simp [dot]
      | cons _ _ => exact (hxy).elim
    | cons x xs => cases y with
      | nil => exact (hxy).elim
      | cons y ys =>
        obtain ⟨h1, h2⟩ := hxy
        simp only [dot]
        have ha : 0 ≤ a := hw a List.mem_cons_self
        have hrest := ih xs ys (fun b hb => hw b (List.mem_cons_of_mem a hb)) h2
        exact Int.add_le_add (Int.mul_le_mul_of_nonneg_left h1 ha) hrest

end Qpu.Xai

import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l
import Qpu.General.Sha3.w
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- Replacing the `i`-th feature by `v` instead of `u` changes the inner product by
`wᵢ (v − u)`. Tactic: induction on `i`. -/
theorem dot_set_sub_set (w l : List Int) (i : Nat) (u v : Int) (hi : i < l.length) :
    dot w (l.set i v) - dot w (l.set i u) = w.getD i 0 * (v - u) := by
  induction i generalizing w l with
  | zero =>
    cases l with
    | nil => simp at hi
    | cons a as =>
      cases w with
      | nil => simp [dot]
      | cons w ws =>
        simp only [List.set_cons_zero, dot, List.getD_cons_zero]
        rw [Int.mul_sub]
        omega
  | succ i ih =>
    cases l with
    | nil => simp at hi
    | cons a as =>
      cases w with
      | nil => simp [dot]
      | cons w ws =>
        simp only [List.length_cons, Nat.add_lt_add_iff_right] at hi
        simp only [List.set_cons_succ, dot, List.getD_cons_succ]
        have := ih ws as hi
        omega

end Qpu.Xai

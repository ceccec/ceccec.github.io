import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.dot

namespace Qpu.ZeroShot

theorem dot_comm (a b : List Nat) : dot a b = dot b a := by
  induction a generalizing b with
  | nil => cases b <;> rfl
  | cons x xs ih =>
    cases b with
    | nil => rfl
    | cons y ys => simp [dot, ih, Nat.mul_comm]

end Qpu.ZeroShot

import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Processing.QuantumGate.g

namespace Qpu.Xai

/-- Telescoping sum. -/
theorem telescope (g : Nat → Int) (n : Nat) :
    ((List.range n).map (fun k => g k - g (k + 1))).sum = g 0 - g n := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [List.range_succ, List.map_append, List.sum_append, ih]
    simp
    omega

end Qpu.Xai

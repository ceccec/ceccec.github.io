import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem sortZ_sorted (l : List Int) : (sortZ l).Pairwise (· ≤ ·) := by
  have h := List.pairwise_mergeSort (le := fun a b : Int => decide (a ≤ b))
    (fun a b c hab hbc => by simp only [decide_eq_true_eq] at hab hbc ⊢; omega)
    (fun a b => by simp only [Bool.or_eq_true, decide_eq_true_eq]; omega) l
  exact h.imp (fun hab => of_decide_eq_true hab)

end Qpu.Federated

import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.General.MachineLearning.FederatedLearning.shares_length
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- Traffic: with `k` shares per client, one round carries `clients · k` share messages. -/
theorem shares_traffic {d : Nat} (k : Nat) : ∀ (cs : List (Vec d × List (Vec d))),
    (∀ c ∈ cs, c.2.length + 1 = k) → (cs.flatMap (fun c => shares c.1 c.2)).length = cs.length * k := by
  intro cs
  induction cs with
  | nil => intro _; simp
  | cons c cs ih =>
    intro h
    rw [List.flatMap_cons, List.length_append, shares_length, h c (List.mem_cons.2 (Or.inl rfl)),
      ih (fun c' hc' => h c' (List.mem_cons_of_mem c hc')), List.length_cons, Nat.add_mul, Nat.one_mul]
    omega

end Qpu.Federated

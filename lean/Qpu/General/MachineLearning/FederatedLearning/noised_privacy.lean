import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.Federated

/-- Privacy: two aggregates at distance `≤ b` can release the same value. -/
theorem noised_privacy (a a' : Int) (b : Nat) (h : -(b : Int) ≤ a - a' ∧ a - a' ≤ b) :
    ∃ e e' : Int, (-(b : Int) ≤ e ∧ e ≤ b) ∧ (-(b : Int) ≤ e' ∧ e' ≤ b) ∧ a + e = a' + e' :=
  ⟨0, a - a', by omega, h, by omega⟩

end Qpu.Federated

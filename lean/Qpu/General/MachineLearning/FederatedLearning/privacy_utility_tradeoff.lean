import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.Federated

/-- Trade-off: a mechanism with noise bound `b` (hence utility error `≤ b`) can only make two
aggregates indistinguishable when they are within `2b` of each other. -/
theorem privacy_utility_tradeoff (a a' e e' : Int) (b : Nat)
    (he : -(b : Int) ≤ e ∧ e ≤ b) (he' : -(b : Int) ≤ e' ∧ e' ≤ b) (hcoll : a + e = a' + e') :
    -(2 * (b : Int)) ≤ a - a' ∧ a - a' ≤ 2 * b := by omega

end Qpu.Federated

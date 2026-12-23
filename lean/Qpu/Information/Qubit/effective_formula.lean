import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.digits_thirtytwo
import Qpu.Information.Qubit.effective
import Qpu.Information.Qubit.gateway
import Qpu.Information.Qubit.gateway_two
import Qpu.Information.Qubit.held
import Qpu.Information.Qubit.variantAt
import Qpu.Information.Qubit.versionAt
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- an address at width `w` holds every digit's `w` save the version digit's `w` and the two gateway bits -/
theorem effective_formula (w : Nat) (h : gateway ≤ w) : effective w = digits * w - w - gateway := by
  rw [gateway_two] at h
  simp only [effective, held, digits_thirtytwo, gateway_two, versionAt, variantAt, List.range_succ, List.range_zero, List.nil_append,
    List.map_append, List.map_cons, List.map_nil, List.sum_append, List.sum_cons, List.sum_nil]
  simp
  omega

end Qubit

import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.gateway
import Qpu.Information.Qubit.gateway_two
import Qpu.Information.Qubit.held
import Qpu.Information.Qubit.holding
import Qpu.Information.Qubit.variantAt
import Qpu.Information.Qubit.versionAt
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- with a variant row (w ≥ 3) every digit but the version digit holds qubits -/
theorem holding_formula (w : Nat) (h : gateway + 1 ≤ w) : holding w = (List.range digits).filter (· ≠ versionAt) := by
  unfold holding
  apply List.filter_congr
  intro i _
  rw [gateway_two] at h
  simp only [held, versionAt, variantAt, gateway_two]
  by_cases h12 : i = 12 <;> by_cases h16 : i = 16 <;> simp [h12, h16] <;> omega

end Qubit

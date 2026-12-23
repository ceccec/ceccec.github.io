import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.columnCouplers
import Qpu.Information.Qubit.couplers
import Qpu.Information.Qubit.digits_held
import Qpu.Information.Qubit.digits_thirtytwo
import Qpu.Information.Qubit.gateway
import Qpu.Information.Qubit.gateway_two
import Qpu.Information.Qubit.held
import Qpu.Information.Qubit.holding_formula
import Qpu.Information.Qubit.pairsMin
import Qpu.Information.Qubit.rowCouplers
import Qpu.Information.Qubit.rows
import Qpu.Information.Qubit.variantAt
import Qpu.Information.Qubit.versionAt
import Qpu.Physics.PhysicalConstant.digits

namespace Qubit

/-- the couplers at every width with a variant row: thirty full rows and the variant row along their bits, and the columns
between the thirty-one rows, two of them meeting the variant row -/
theorem couplers_formula (w : Nat) (h : gateway + 1 ≤ w) :
    couplers w = (digits - coins) * (w - 1) + (w - gateway - 1) + (digits - coins - coins) * w + coins * (w - gateway) := by
  have hh := holding_formula w h
  have hl := digits_held
  simp only [couplers, rowCouplers, columnCouplers, rows]
  rw [hh, hl, digits_thirtytwo, coins_two, gateway_two]
  rw [gateway_two] at h
  simp only [List.map_cons, List.map_nil, held, versionAt, variantAt, gateway_two]
  simp only [pairsMin, List.sum_cons, List.sum_nil]
  simp only [Nat.reduceEqDiff, ite_true, ite_false, Nat.min_self]
  clear hh hl
  rw [show min w (w - 2) = w - 2 by omega, show min (w - 2) w = w - 2 by omega]
  omega

end Qubit

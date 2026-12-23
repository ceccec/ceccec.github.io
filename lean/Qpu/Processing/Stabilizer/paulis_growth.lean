import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_add
import Qpu.General.MlDsa.omega
import Qpu.Processing.Stabilizer.paulis

/-- One more qubit quadruples the phased Pauli group, for every nn. -/
theorem paulis_growth (nn : Nat) : paulis (nn + 1) = 4 * paulis nn := by
  rw [paulis, paulis, show 2 * (nn + 1) + 2 = (2 * nn + 2) + 2 from by omega, mintOf_add]
  rw [show mint 2 = 4 from rfl, Nat.mul_comm]

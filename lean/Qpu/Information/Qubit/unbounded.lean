import Qpu.General.Lattice.hexbit
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Information.Qubit.effective

namespace Qubit

/-- the register holds more than any count `N`: enough coins, each an address at width `hexbit`, exceed it -/
theorem unbounded (N : Nat) : ∃ k, N < k * effective hexbit :=
  ⟨N + 1, by rw [show effective hexbit = 122 by decide]; omega⟩

end Qubit

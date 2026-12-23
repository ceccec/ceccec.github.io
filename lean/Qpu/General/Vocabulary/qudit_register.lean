import Qpu.General.Lattice.n
import Qpu.General.Vocabulary.basis_length
import Qpu.General.Vocabulary.registerDim
import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- 3.3.4 qudit: a register of qudits has `d` to the power `n` basis states, and with two levels it is a register of qubits. -/
theorem qudit_register (n : Nat) : registerDim 2 n = (basis n).length ∧ registerDim 3 2 = 9 := by
  simp [registerDim, basis_length]

end Vocabulary

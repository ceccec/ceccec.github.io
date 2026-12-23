import Qpu.General.Vocabulary.e0
import Qpu.General.Vocabulary.e1

namespace Vocabulary

/-- 3.2.12 Hamiltonian: the Hamiltonian gives the ground state energy minus one and the excited state energy one. -/
theorem hamiltonian_energies : hamiltonian.apply e0 = (-1, 0) ∧ hamiltonian.apply e1 = (0, 1) := by decide

end Vocabulary

import Qpu.General.Lattice.n
import Qpu.General.Vocabulary.basis_length
import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- 3.2.6 quantum system: two systems taken as one have the product of their dimensions. -/
theorem system_dimension (m n : Nat) : (basis (m + n)).length = (basis m).length * (basis n).length := by
  simp [basis_length, Nat.pow_add]

end Vocabulary

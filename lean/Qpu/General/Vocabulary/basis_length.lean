import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.basis

namespace Vocabulary

/-- 3.1.4 simulator: a simulator of `n` qubits holds two to the power `n` amplitudes. -/
theorem basis_length (n : Nat) : (basis n).length = 2 ^ n := by
  induction n with
  | zero => rfl
  | succ n ih => simp [basis, ih, Nat.pow_succ]; omega

end Vocabulary

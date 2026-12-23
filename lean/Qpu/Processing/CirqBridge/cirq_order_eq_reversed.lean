import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

namespace CirqBridge

/-- An index in Cirq's order, the first qubit the most significant bit, equals the index in the simulator's order, the first qubit
the least significant, over the qubits read in reverse. From Mathlib's `Fintype.sum_equiv` and `Fin.revPerm_apply`. -/
theorem cirq_order_eq_reversed (n : ℕ) (b : Fin n → ℕ) :
    ∑ i : Fin n, b i * 2 ^ (n - 1 - (i : ℕ)) = ∑ i : Fin n, b (Fin.rev i) * 2 ^ (i : ℕ) := by
  rw [← Fintype.sum_equiv Fin.revPerm (fun i => b (Fin.rev i) * 2 ^ (i : ℕ)) (fun i => b i * 2 ^ (n - 1 - (i : ℕ)))]
  intro i
  simp only [Fin.revPerm_apply, Fin.val_rev]
  congr 2
  omega

end CirqBridge

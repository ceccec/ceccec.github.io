import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.fold_128_to_122_fiber
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Cardinality decomposition of a 128-bit ISO/IEC 9834-8 UUID into 122 free qubits and 6 fixed version/variant bits.
Composed from `Qpu.Verify.Uuid.fold_128_to_122_fiber` with Mathlib's `Fintype.card_fun`, `Fintype.card_bool` and
`Fintype.card_fin`. -/
theorem card_128_eq_card_122_mul_fixed :
    Fintype.card (Fin totalBits → Bool) =
      Fintype.card (Fin (totalBits - fixedBits) → Bool) * Fintype.card (Fin fixedBits → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
  exact fold_128_to_122_fiber

end Qpu.Verify.Uuid

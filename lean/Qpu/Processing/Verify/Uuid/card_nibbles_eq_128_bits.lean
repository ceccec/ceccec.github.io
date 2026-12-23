import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Exact equivalence between 32 hexadecimal nibbles (hexbits of width 4) and 128 bits. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `Nat.pow_mul`. -/
theorem card_nibbles_eq_128_bits :
    Fintype.card (Fin 32 → Fin 16) = Fintype.card (Fin totalBits → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
  rw [show (16 : Nat) = 2 ^ 4 from rfl, ← Nat.pow_mul]
  rfl

end Qpu.Verify.Uuid

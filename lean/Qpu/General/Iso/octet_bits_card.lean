import Qpu.General.Sha3.b

namespace Iso

/-- IEC 80000-13:2008: `b` octets (bytes) of 8 bits carry `2 ^ (b * 8)` binary states. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `pow_mul'`. -/
theorem octet_bits_card (b : Nat) :
    Fintype.card (Fin b → Fin 8 → Bool) = 2 ^ (b * 8) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin, pow_mul']

end Iso

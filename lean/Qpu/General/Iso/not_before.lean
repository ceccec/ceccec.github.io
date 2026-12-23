
namespace Iso

/-- ISO/IEC 18014-1, a time-stamp as the quantum clock gives one: a receipt that carries a pulse's output, unpredictable before the pulse,
cannot precede it, so the pulse's instant bounds the receipt and every later one from below. From Mathlib's `le_trans`. -/
theorem not_before (pulse receipt later : ℕ) (h₁ : pulse ≤ receipt) (h₂ : receipt ≤ later) : pulse ≤ later := le_trans h₁ h₂

end Iso

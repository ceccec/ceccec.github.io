import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

/-- Minimal 16-bit Pravets limb cover for any `b`-bit integer: `⌈b / 16⌉` limbs cover `b` bits tightly (`Nat.div_add_mod`). -/
theorem limbs16_cover (b : Nat) : 16 * ((b + 15) / 16) ≥ b ∧ (b > 0 → 16 * ((b + 15) / 16 - 1) < b) := by
  have h := Nat.div_add_mod (b + 15) 16
  omega

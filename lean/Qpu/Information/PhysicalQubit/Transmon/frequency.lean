
namespace Transmon
open PhysicalConstant

/-- f₀₁ = ⌊√(8 E_J E_C)⌋ − E_C -/
def frequency (EJ EC f : Nat) : Prop := (f + EC) * (f + EC) ≤ 8 * EJ * EC ∧ 8 * EJ * EC < (f + EC + 1) * (f + EC + 1)
instance (EJ EC f : Nat) : Decidable (frequency EJ EC f) := by unfold frequency; infer_instance




end Transmon

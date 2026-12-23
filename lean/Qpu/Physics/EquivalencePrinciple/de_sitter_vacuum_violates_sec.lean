
namespace Qpu.Physics.EquivalencePrinciple

/-- General Relativity de Sitter vacuum equation of state (`p = -rho`): the Strong Energy Condition trace
`rho + (-rho + -rho + -rho)` equals `-(rho + rho)`, which is strictly negative for any positive vacuum energy density
`rho > 0` (cosmic acceleration via cosmological constant Lambda, not negative-mass antigravity).
Proved with Mathlib's `add_neg_cancel_left`, `neg_add`, `neg_lt_zero`, `add_pos`,
`IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`,
`AddGroup.addLeftReflectLE_of_addLeftMono` and `Rat.instAddLeftMono`. -/
theorem de_sitter_vacuum_violates_sec (rho : ℚ) (hrho : 0 < rho) :
    rho + (-rho + (-rho + -rho)) < 0 := by
  rw [add_neg_cancel_left, ← neg_add]
  exact neg_lt_zero.mpr (add_pos hrho hrho)

end Qpu.Physics.EquivalencePrinciple

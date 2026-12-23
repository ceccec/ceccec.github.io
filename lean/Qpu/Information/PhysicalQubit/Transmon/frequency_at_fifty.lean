import Qpu.General.MlDsa.omega

namespace Transmon

/-- at E_J = 50 E_C exactly, f₀₁ = 19 E_C: √(8 · 50 · E_C²) = 20 E_C, for every E_C -/
theorem frequency_at_fifty (EC : Nat) : (19 * EC + EC) * (19 * EC + EC) = 8 * (50 * EC) * EC := by
  rw [show 19 * EC + EC = 20 * EC by omega, Nat.mul_mul_mul_comm, Nat.mul_assoc 8, Nat.mul_assoc 50, ← Nat.mul_assoc 8]

end Transmon
/-- info: 'Transmon.frequency_at_fifty' depends on axioms: [propext, Quot.sound] -/
#guard_msgs in #print axioms Transmon.frequency_at_fifty

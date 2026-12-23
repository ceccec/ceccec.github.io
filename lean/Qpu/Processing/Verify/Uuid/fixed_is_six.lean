import Qpu.Processing.Verify.Uuid.fixedBits

namespace Qpu.Verify.Uuid

/-- The version's four qubits and the variant's two are the standard's six fixed bits. -/
theorem fixed_is_six : fixedBits = 6 := by decide

end Qpu.Verify.Uuid

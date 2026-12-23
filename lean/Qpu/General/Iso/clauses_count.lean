import Qpu.General.Lattice.n

namespace Iso

/-- The register holds eighty-six terms: the sum of its groups. -/
theorem clauses_count : clauses.length = 86 ∧ (groups.map fun (_, _, n) => n).sum = 86 := by decide

end Iso

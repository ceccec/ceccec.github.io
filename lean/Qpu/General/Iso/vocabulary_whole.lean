import Qpu.General.Lattice.n

namespace Iso

/-- ISO/IEC 4879: every term of the register is numbered and witnessed. -/
theorem vocabulary_whole : clauses.length = (groups.map fun (_, _, n) => n).sum := by decide

end Iso

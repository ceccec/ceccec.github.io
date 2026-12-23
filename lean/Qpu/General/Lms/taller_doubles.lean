import Qpu.General.Lms.leaves

namespace Lms

/-- A tree one height taller holds twice the one-time keys. -/
theorem taller_doubles : heights.all (fun h => leaves (h + 1) == 2 * leaves h) = true := by decide

end Lms

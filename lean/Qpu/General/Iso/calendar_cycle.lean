import Qpu.General.Iso.leap

namespace Iso

/-- ISO 8601: four hundred years hold ninety-seven leap years and a whole number of weeks. -/
theorem calendar_cycle :
    leap 2024 = true ∧ leap 1900 = false ∧ leap 2000 = true ∧
    ((List.range 400).filter leap).length = 97 ∧ (400 * 365 + 97) % 7 = 0 := by decide

end Iso

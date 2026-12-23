import Qpu.General.Iso.letterCodes

namespace Iso

/-- ISO 3166-1: a country has a code of two letters, a code of three letters and a number of three digits. -/
theorem country_codes : letterCodes 2 = 676 ∧ letterCodes 3 = 17576 ∧ 10 ^ 3 = 1000 := by decide

end Iso

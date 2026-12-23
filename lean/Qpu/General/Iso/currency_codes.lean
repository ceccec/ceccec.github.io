import Qpu.General.Iso.letterCodes

namespace Iso

/-- ISO 4217: a currency has a code of three letters and a number of three digits. -/
theorem currency_codes : letterCodes 3 = 17576 ∧ 10 ^ 3 = 1000 := by decide

end Iso

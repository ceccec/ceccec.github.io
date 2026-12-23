import Qpu.General.Iso.letterCodes

namespace Iso

/-- ISO 639-1: a language has a code of two letters. -/
theorem language_codes : letterCodes 2 = 676 := by decide

end Iso

import Qpu.General.MlKem.ctBytes

namespace MlKem

/-- The ciphertexts of the three parameter sets, from their own compression widths. -/
theorem ciphertexts :
    ctBytes 2 10 4 = 768 ∧ ctBytes 3 10 4 = 1088 ∧ ctBytes 4 11 5 = 1568 := by decide

end MlKem

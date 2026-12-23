import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Iso

/-- ISO/IEC 9594-8, a certification path valid at an instant: an instant lies in two validity periods exactly when it lies in the one from
the later start to the earlier end. From Mathlib's `Set.Icc_inter_Icc`. -/
theorem validity_meet (a b c d : ℕ) : Set.Icc a b ∩ Set.Icc c d = Set.Icc (a ⊔ c) (b ⊓ d) := Set.Icc_inter_Icc

end Iso

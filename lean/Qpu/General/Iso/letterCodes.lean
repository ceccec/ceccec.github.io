import Qpu.General.Lattice.measurement
import Qpu.General.Lms.leaves
import Qpu.Processing.QuantumComputer.Wiring
import Qpu.Processing.Verify.MlKem.of

namespace Iso

/-- The codes a fixed number of letters of a twenty-six letter alphabet can spell. -/
def letterCodes (letters : Nat) : Nat := 26 ^ letters







-- ISO/IEC 17025 §6.5: a measurement is traceable through an unbroken chain of comparisons, each contributing its variance, and the chain's
-- combined variance is their sum (ISO/IEC Guide 98-3, 5.1.2), so no link is left out: each one is bounded by the whole.

-- ISO/IEC 17050-1: a supplier declares conformity only to requirements fulfilled; the declaration is the meet of the verdicts, true exactly
-- when every verdict is, so one requirement unfulfilled leaves nothing declared.

























end Iso

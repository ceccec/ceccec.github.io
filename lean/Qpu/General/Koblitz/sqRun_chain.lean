import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz.sqRun_add
import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Koblitz

/-- Two chained steps compose into one. -/
theorem sqRun_chain {f a b c m n : Nat} (h1 : sqRun f a m = b) (h2 : sqRun f b n = c) : sqRun f a (m + n) = c := by
  rw [sqRun_add, h1, h2]

end Koblitz

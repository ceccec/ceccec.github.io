import Qpu.General.Koblitz.sqRun
import Qpu.General.Lattice.n

namespace Koblitz

/-- Squaring m + n times is squaring m times and then n times. -/
theorem sqRun_add (f m n a : Nat) : sqRun f a (m + n) = sqRun f (sqRun f a m) n := by
  induction m generalizing a with
  | zero => simp [sqRun]
  | succ m ih => rw [Nat.succ_add]; exact ih _

end Koblitz

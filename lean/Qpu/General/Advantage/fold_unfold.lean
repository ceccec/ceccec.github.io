import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

namespace Advantage

/-- The fold that closes a block opens it again: the mirror of the mirror of a place is the place. By Fin.rev_rev. -/
theorem fold_unfold (n : Nat) (i : Fin n) : Fin.rev (Fin.rev i) = i := Fin.rev_rev i

end Advantage

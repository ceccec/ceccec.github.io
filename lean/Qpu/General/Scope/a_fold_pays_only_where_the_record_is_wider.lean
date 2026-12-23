import Qpu.General.Lattice.seed
import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.folded
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.Codata.sections

/-- The fold pays only where the record is wider than its address: a section already inside one address
is carried whole, and folding it would cost more than it saves, which the kernel decides rather than the
prose claiming it. -/
theorem a_fold_pays_only_where_the_record_is_wider :
    ∀ sections < witnessesPerHexbit, seed ≤ sections → addressBytes ≤ folded sections := by decide +kernel

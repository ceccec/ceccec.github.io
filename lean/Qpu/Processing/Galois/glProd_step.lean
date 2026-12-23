import Qpu.General.Mint.mint
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Galois.glProd

/-- One GL factor, for every n, i. -/
theorem glProd_step (nn i : Nat) : glProd nn (i + 1) = (mint nn - mint i) * glProd nn i := rfl

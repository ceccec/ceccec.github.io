import Qpu.General.Mint.mint
import Qpu.Processing.Clifford.sympProd

/-- One symplectic factor, for every j. -/
theorem sympProd_step (j : Nat) : sympProd (j + 1) = (mint (2 * (j + 1)) - 1) * sympProd j := rfl

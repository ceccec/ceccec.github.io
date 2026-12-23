import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k
import Qpu.Processing.Stabilizer.stabProd

/-- One stabilizer factor, for every k. -/
theorem stabProd_step (k : Nat) : stabProd (k + 1) = (mint (k + 1) + 1) * stabProd k := rfl

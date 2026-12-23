import Qpu.General.IntegerKind.anyBelow
import Qpu.General.IntegerKind.fermatAt
import Qpu.General.Lattice.coins
import Qpu.General.MlDsa.k


/-- Whether an integer carries the Fermat form, searched over the coins. -/
def isFermat (m : Nat) : Bool := anyBelow (fun k => fermatAt k == m) coins

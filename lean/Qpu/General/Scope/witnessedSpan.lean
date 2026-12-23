import Qpu.General.Lattice.coins
import Qpu.General.Scope.a_number_does_not_name_its_formula
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.EnergyGap.gap
import Qpu.Processing.QuantumProcessor.width
import Qpu.Processing.Verify.MlKem.of


/-- The span the witnessed addresses occupy: one band per formula, each the hexbit's witness span wide. -/
def witnessedSpan : Nat := coins * witnessesPerHexbit







-- the gap is closed on the witnessed address and on nothing less: the number alone still does not decide
-- (a_number_does_not_name_its_formula stands), and no factoring of any width is claimed or performed here.

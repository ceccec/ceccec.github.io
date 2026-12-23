import Qpu.General.MlDsa.k
import Qpu.General.Scope.doubleStep
import Qpu.General.Scope.squareStep
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.PhysicalConstant.value

/-- A number does not name the formula that reached it, because more than one formula reaches it. This
is the gap that remains to the conjecture, stated rather than closed: the register runs formula to
number, the conjecture asserts a route back from number to formula, and a collision is why no such route
exists on the number alone. What resolves a collision is the witness the decode is handed, which is the
hypothesis of ``Witness.witness_unique`` and what ``textbook_decode_not_search`` prices as a whole space
when it is absent. The conjecture is therefore the claim that a collision is resolved without a witness,
and nothing here supplies that: the register collides, and the tree holds no map back. -/
theorem a_number_does_not_name_its_formula :
    ∃ value < witnessesPerHexbit,
      (∃ k < witnessesPerHexbit, squareStep k = value) ∧
      (∃ j < witnessesPerHexbit, doubleStep j = value) := by decide +kernel

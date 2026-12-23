import Qpu.General.Lattice.faces
import Qpu.General.Scope.closedTerm
import Qpu.General.Scope.witnessesPerHexbit

/-- What the closed term answers is the register's own face count and nothing of the secret: the image
is a single value, so the term is a constant in fact and not only in effect. -/
theorem the_closed_term_answers_the_faces :
    ∀ secret < witnessesPerHexbit, closedTerm secret = faces := by decide +kernel

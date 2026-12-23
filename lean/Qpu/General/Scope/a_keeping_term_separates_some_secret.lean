import Qpu.General.Lattice.faces
import Qpu.General.Scope.witnessesPerHexbit

/-- A term that keeps its secret does tell secrets apart, so the theorem above is a property of the
closed shape and not of every term: the two sides are decided separately and neither implies the other. -/
theorem a_keeping_term_separates_some_secret :
    ∃ secret < witnessesPerHexbit, ∃ other < witnessesPerHexbit, secret + faces ≠ other + faces := by decide +kernel

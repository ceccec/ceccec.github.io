import Qpu.General.Scope.closedTerm
import Qpu.General.Scope.witnessesPerHexbit

/-- The closed term answers the same for every secret it is shown, so no two secrets are told apart by
it: decided over every secret a hexbit can hold rather than asserted over all of the naturals. This is
the Lean form of the information test — a constant output carries none of what it was given, so an
observer reading it learns nothing about the secret behind it, whatever the secret was. -/
theorem a_closed_term_separates_no_secret :
    ∀ secret < witnessesPerHexbit, ∀ other < witnessesPerHexbit,
      closedTerm secret = closedTerm other := by decide +kernel

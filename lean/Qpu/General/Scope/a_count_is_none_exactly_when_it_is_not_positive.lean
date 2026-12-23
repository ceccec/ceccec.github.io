import Qpu.General.Scope.noCall
import Qpu.General.Scope.witnessesPerHexbit

/-- A count of direct calls is none exactly when it is not positive, decided over every count a
hexbit can hold rather than asserted over all of the naturals. This is the witness the rule
google-via-payload rests on: the kernel decides it here, so no library theorem carries the rule and
the name states what is decided rather than which door it is quoted at. -/
theorem a_count_is_none_exactly_when_it_is_not_positive :
    ∀ direct < witnessesPerHexbit, direct = noCall ↔ ¬noCall < direct := by decide +kernel

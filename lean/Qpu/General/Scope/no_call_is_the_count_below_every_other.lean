import Qpu.General.Scope.noCall
import Qpu.General.Scope.witnessesPerHexbit

theorem no_call_is_the_count_below_every_other : ∀ direct < witnessesPerHexbit, noCall ≤ direct := by decide +kernel

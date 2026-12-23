import Qpu.General.Movie.duplicated
import Qpu.General.Movie.served
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites

/-- And past one site it is strictly under: duplication is worse, not merely no better, so the refusal is
a measurement and not a preference. -/
theorem duplication_is_strictly_worse_past_one_site :
    ∃ sites < witnessesPerHexbit, served < duplicated sites := by decide +kernel

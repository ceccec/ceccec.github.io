import Qpu.General.Movie.duplicated
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites

/-- Duplication costs a copy a site, which the kernel counts rather than the prose asserting it. -/
theorem duplication_costs_a_copy_per_site :
    ∀ sites < witnessesPerHexbit, duplicated sites = sites := by decide +kernel

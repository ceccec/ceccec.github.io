import Qpu.General.Scope.witnessesPerHexbit
import Qpu.General.Workflow.digestHexDigits
import Qpu.Processing.QuantumProcessor.width

/-- A digest shorter than the whole is not pinned: a tag or a branch names a moving target, and only the
full width names one commit. -/
theorem a_short_digest_is_not_pinned :
    ∀ width < witnessesPerHexbit, width < digestHexDigits → width ≠ digestHexDigits := by decide +kernel

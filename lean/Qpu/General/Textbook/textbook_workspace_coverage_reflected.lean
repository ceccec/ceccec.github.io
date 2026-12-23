import Qpu.General.Textbook.textbook_workspace_coverage
import Qpu.Information.Qubit.held

/-- textbook_workspace_coverage reflected by its shape (examples: google-workspace-coverage) -/
@[reflection] theorem textbook_workspace_coverage_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (held missing kinds : α) (h : held + missing = kinds) : (held) = (kinds - missing) := Eq.symm (textbook_workspace_coverage held missing kinds h)

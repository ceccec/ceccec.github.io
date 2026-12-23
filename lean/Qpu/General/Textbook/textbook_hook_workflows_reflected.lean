import Qpu.General.Textbook.textbook_hook_workflows

/-- textbook_hook_workflows reflected by its shape, equality (examples: repository-workflow, repository-probes, repository-ci) -/
@[reflection] theorem textbook_hook_workflows_reflected (σ : Nat) : σ - (8) = σ - (6 + 1 + 1) := congrArg (σ - ·) (Eq.symm (textbook_hook_workflows))

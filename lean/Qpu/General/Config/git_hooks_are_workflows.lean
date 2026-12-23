import Qpu.General.Sha3.w

namespace Config

/-- Every git hook is a workflow, every agent hook is a workflow git does not start, and every other workflow is one
    CI, the deploy or the runner's retire or catchup starts. -/
theorem git_hooks_are_workflows :
    (gitHooks.all fun hook => workflows.contains hook) = true ∧ (agentEvents.all fun hook => workflows.contains hook.1 && !gitHooks.contains hook.1) = true ∧ (workflows.filter fun w => !gitHooks.contains w && !(agentEvents.map (·.1)).contains w) = ["ci", "pre-deploy", "retire", "catchup"] := by
  decide

end Config

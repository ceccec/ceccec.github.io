import Qpu.General.Config.workflows
import Qpu.Processing.Verify.MlKem.of

namespace Config

/-- The workflows that run after the act: they report it and cannot refuse it. -/
def afterHooks : List String := ["post-commit", "post-push"]

-- The workflows the harness of an agent starts, each with the harness event that starts it: the tree's court for a
-- session, before a tool runs.

end Config

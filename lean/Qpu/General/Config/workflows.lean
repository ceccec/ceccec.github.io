import Qpu.General.Vocabulary.prepare

namespace Config

/-- The workflows the repository tool serves: the points at which the tree checks itself. -/
def workflows : List String := ["pre-commit", "commit-msg", "pre-push", "post-commit", "post-push", "prepare-commit-msg", "ci", "pre-deploy", "pre-tool", "session-start", "retire", "catchup"]


end Config

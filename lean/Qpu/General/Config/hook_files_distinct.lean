import Qpu.General.Config.hookFile

namespace Config

/-- Every workflow git starts has its own hook file, and the workflows after the act are among those git starts. -/
theorem hook_files_distinct :
    (gitHooks.map hookFile).eraseDups.length = gitHooks.length ∧ (afterHooks.all fun hook => gitHooks.contains hook) = true := by
  decide

end Config

import Qpu.General.Config.passwordHashIterations
import Qpu.General.Config.workerHashLimit

namespace Config

/-- The count is one Payload offers, the Worker runs it, and Payload's default does not fit the Worker. -/
theorem password_hash_fits :
    passwordHashIterations = 100000 ∧ passwordHashChoices.contains passwordHashIterations = true ∧
    passwordHashIterations ≤ workerHashLimit ∧ workerHashLimit < passwordHashChoices.foldl max 0 := by decide

end Config

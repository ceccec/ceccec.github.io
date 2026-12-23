import Qpu.General.Config.workerHashLimit

namespace Config

def passwordHashIterations : Nat := (passwordHashChoices.filter (· ≤ workerHashLimit)).foldl max 0



end Config

import Qpu.General.Thousand.bound

namespace Config

/-- The address of the theorem ledger among the connector's resources. -/
def leanResource : String := "lean://qpu/theorems"

-- The domains bound to the Worker, each with its tenant. Wrangler's routes, the hosts the server answers and serves
-- free and the hosts the site names are built from this one list (lean/tools/Config.lean writes them).

end Config

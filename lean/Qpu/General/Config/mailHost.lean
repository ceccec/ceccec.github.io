import Qpu.General.Config.tenants
import Qpu.Physics.Laureate.after

namespace Config

/-- The host of that mailbox: the business tenant's domain without its Worker label. -/
def mailHost : String := "psg.bg"

-- The smoke after a deploy probes every tenant at every path once: its requests are the tenants times the paths.


end Config

import Qpu.General.Config.mailHost
import Qpu.General.Config.tenants

namespace Config

/-- The mail host is the business tenant's domain: its Worker host is `qpu.` before it in the tenants list. -/
theorem mail_host_is_business_tenant : ("qpu." ++ mailHost, "psg") ∈ tenants := by decide

end Config

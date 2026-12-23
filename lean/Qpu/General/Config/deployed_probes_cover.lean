import Qpu.General.Config.tenants

namespace Config

theorem deployed_probes_cover (paths : List String) : (tenants ×ˢ paths).length = tenants.length * paths.length :=
  List.length_product tenants paths

end Config

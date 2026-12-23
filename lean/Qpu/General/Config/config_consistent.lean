import Qpu.General.Config.insertDefault

namespace Config

/-- The configuration is consistent: nine plugins, each named once; three tools served first; and the default insert strategy is one of the strategies. -/
theorem config_consistent :
    officialPlugins.length = 9 ∧ officialPlugins.eraseDups.length = 9 ∧ clayFirst.length = 3 ∧
    insertStrategies.contains insertDefault = true ∧ formulas.length = 3 := by decide

end Config

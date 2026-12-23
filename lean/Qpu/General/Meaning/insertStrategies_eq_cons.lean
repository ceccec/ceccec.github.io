
namespace Config

/-- `Config.insertStrategies` in Mathlib `List.cons` form. -/
theorem Config.insertStrategies_eq_cons : Config.insertStrategies = List.cons (Config.insertStrategies.headD default) Config.insertStrategies.tail := rfl

end Config

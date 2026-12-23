
namespace Config

/-- `Config.officialPlugins` in Mathlib `List.cons` form. -/
theorem Config.officialPlugins_eq_cons : Config.officialPlugins = List.cons (Config.officialPlugins.headD default) Config.officialPlugins.tail := rfl

end Config

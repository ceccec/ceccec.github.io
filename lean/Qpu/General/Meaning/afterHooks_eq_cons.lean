
namespace Config

/-- `Config.afterHooks` in Mathlib `List.cons` form. -/
theorem Config.afterHooks_eq_cons : Config.afterHooks = List.cons (Config.afterHooks.headD default) Config.afterHooks.tail := rfl

end Config

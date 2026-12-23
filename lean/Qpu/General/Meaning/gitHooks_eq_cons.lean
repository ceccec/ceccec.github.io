
namespace Config

/-- `Config.gitHooks` in Mathlib `List.cons` form. -/
theorem Config.gitHooks_eq_cons : Config.gitHooks = List.cons (Config.gitHooks.headD default) Config.gitHooks.tail := rfl

end Config

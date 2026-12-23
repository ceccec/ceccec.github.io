
namespace Config

/-- `Config.workflows` in Mathlib `List.cons` form. -/
theorem Config.workflows_eq_cons : Config.workflows = List.cons (Config.workflows.headD default) Config.workflows.tail := rfl

end Config

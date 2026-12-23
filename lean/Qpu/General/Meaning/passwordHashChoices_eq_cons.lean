
namespace Config

/-- `Config.passwordHashChoices` in Mathlib `List.cons` form. -/
theorem Config.passwordHashChoices_eq_cons : Config.passwordHashChoices = List.cons (Config.passwordHashChoices.headD default) Config.passwordHashChoices.tail := rfl

end Config


namespace Config

/-- `Config.sdkCollections` in Mathlib `List.cons` form. -/
theorem Config.sdkCollections_eq_cons : Config.sdkCollections = List.cons (Config.sdkCollections.headD default) Config.sdkCollections.tail := rfl

end Config

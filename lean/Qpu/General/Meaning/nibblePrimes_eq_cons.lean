
namespace Config

/-- `Config.formulas` length in Mathlib `List.length`. -/
theorem Config.nibblePrimes_eq_cons : Config.nibblePrimes = List.cons (Config.nibblePrimes.headD default) Config.nibblePrimes.tail := rfl

end Config


namespace Thousand

/-- The 17 prime factors of `2 ^ 999 + 1` yield `327680` exact divisor products via `decide +kernel`. -/
theorem thousand_variant_products_eq :
    [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2].prod = 327680 := by decide +kernel

end Thousand

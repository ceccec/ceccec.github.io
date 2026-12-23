
/-- Lean leads every coin lead: the sealed-UUID register is 32×4−4−2 = 122 (REGISTER); Capacity 29 and 29×8 are not the coin register, so pack/cross/price/catalog/market/ISO_4217_COIN/ISO_22739 refuse any coin path Lean does not prove (examples: currency-market, currency-refuse-qpu) -/
theorem textbook_coin_lean_sot : 32 * 4 - 4 - 2 = 122 ∧ 29 ≠ 122 ∧ 29 * 8 ≠ 122 := by decide

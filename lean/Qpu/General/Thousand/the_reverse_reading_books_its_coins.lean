import Qpu.General.Thousand.mixedRadixUnrank

namespace Thousand

/-- In reverse the bits are the coins: the top divisor's exponent vector spends twenty coins either
way it is read, and every index lands in one of the eight octants of the double torus. -/
theorem the_reverse_reading_books_its_coins :
    (mixedRadixUnrank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2] 327679).sum = 20
      ∧ (mixedRadixUnrank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2] 327679).reverse.sum
          = 20
      ∧ 327679 % 8 < 8 ∧ 8 * (327679 / 8) + 327679 % 8 = 327679 := by
  decide +kernel

end Thousand

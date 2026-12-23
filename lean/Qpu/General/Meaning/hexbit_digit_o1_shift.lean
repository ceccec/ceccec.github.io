import Qpu.Physics.HilbertSpace.i

/-- Single-instruction `O(1)` hexbit qubit extraction: shifting an address right by `4 * j` bits and masking with `15`
equals the exact mixed-radix division and modulus `(i / 2 ^ (4 * j)) % 16`
(`Nat.shiftRight_eq_div_pow`, `Nat.and_two_pow_sub_one_eq_mod`). -/
theorem hexbit_digit_o1_shift (i j : Nat) : (i >>> (4 * j)) &&& 15 = (i / 2 ^ (4 * j)) % 16 := by
  rw [Nat.shiftRight_eq_div_pow]
  exact Nat.and_two_pow_sub_one_eq_mod (i / 2 ^ (4 * j)) 4

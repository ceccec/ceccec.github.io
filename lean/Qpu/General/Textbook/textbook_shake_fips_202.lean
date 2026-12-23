
/-- SHAKE, as NIST FIPS 202 §6.2 specifies it, leaves a sponge of 1600 bits a capacity of twice its security strength, so SHAKE128 absorbs at a rate of 1344 bits and SHAKE256 at 1088 bits. -/
theorem textbook_shake_fips_202 : 1600 - 256 = 1344 ∧ 256 = 2 * 128 ∧ 1600 - 512 = 1088 ∧ 512 = 2 * 256 := by decide

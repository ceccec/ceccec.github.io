
/-- X25519 and X448, as RFC 7748 §5 specifies them, take scalars and points of 32 and 56 bytes, which are 256 and 448 bits, and the field of X448 is below 2^448. -/
theorem textbook_xecdh_rfc_7748 : 32 * 8 = 256 ∧ 56 * 8 = 448 ∧ 2 ^ 448 - 2 ^ 224 - 1 < 2 ^ 448 := by decide +kernel

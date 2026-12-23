
/-- AES-GCM, as NIST SP 800-38D §7.1 specifies it, takes a 96-bit initialisation vector, 12 bytes, and forms the first counter block by appending 31 zero bits and a one, 96 + 31 + 1 = 128 bits, and its full tag is 128 bits, 16 bytes. -/
theorem textbook_aes_gcm_sp_800_38d : 8 * 12 = 96 ∧ 96 + 31 + 1 = 128 ∧ 8 * 16 = 128 := by decide

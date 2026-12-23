
/-- LMS, as NIST SP 800-208 §4 specifies it, signs with a Merkle tree of height h that holds 2^h one-time keys, for h of 5, 10, 15, 20 and 25. -/
theorem textbook_lms_sp_800_208 : 2 ^ 5 = 32 ∧ 2 ^ 10 = 1024 ∧ 2 ^ 15 = 32768 ∧ 2 ^ 20 = 1048576 ∧ 2 ^ 25 = 33554432 := by decide

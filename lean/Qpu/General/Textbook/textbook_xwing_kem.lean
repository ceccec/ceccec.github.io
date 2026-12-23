
/-- X-Wing, as draft-connolly-cfrg-xwing-kem specifies it, joins ML-KEM-768 to X25519, so its ciphertext is the 1088 bytes of one and the 32 bytes of the other, 1120 bytes, and its public key is 1184 + 32 = 1216 bytes. -/
theorem textbook_xwing_kem : 1088 + 32 = 1120 ∧ 1184 + 32 = 1216 := by decide

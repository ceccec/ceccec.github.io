
/-- HMAC, as NIST FIPS 198-1 §4 specifies it, hashes the key block xor the inner pad followed by the message, then the key block xor the outer pad followed by that digest: the two pads, 0x36 and 0x5c, differ by 0x6a in every byte, and for HMAC-SHA-384 the outer hash takes the 128-byte block and the 48-byte digest, 128 + 48 = 176 bytes. -/
theorem textbook_hmac_fips_198_1 : 0x36 ^^^ 0x5c = 0x6a ∧ 128 + 48 = 176 := by decide

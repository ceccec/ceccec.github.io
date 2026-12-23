import Qpu.General.Lattice.n

/-- a string of n bytes is n · 8 bits, so it takes 2^(8n) values, and each byte is two hexadecimal digits, 256^n = 16^(2n) (AES-256-GCM: a 32-byte key is 256 bits, a 12-byte nonce 96, a 16-byte tag 128, and 10 bytes of text 20 hexadecimal digits). From Mathlib's `Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `pow_mul` (examples: seal-aead) -/
theorem textbook_aead_sizes (n : Nat) : Fintype.card (Fin n → Fin 8 → Bool) = 2 ^ (8 * n) ∧
    Fintype.card (Fin n → Fin 256) = Fintype.card (Fin (2 * n) → Fin 16) := by
  refine ⟨?_, ?_⟩
  · simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin, pow_mul]
  · simp only [Fintype.card_fun, Fintype.card_fin, pow_mul]; rfl

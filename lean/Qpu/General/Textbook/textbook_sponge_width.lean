import Qpu.General.Sha3.capacity

/-- every FIPS 202 sponge is one row: its rate is the 1600-bit state less its capacity, so rate and capacity fill the state again, from Lean's `Nat.sub_add_cancel`; its pad byte is its domain suffix's bits then the first 1 of pad10*1 read in base 2, least significant first: 01 then 1 is 6, 1111 then 1 is 31 (examples: standards-sponge) -/
theorem textbook_sponge_width (capacity : ℕ) (h : capacity ≤ 1600) : 1600 - capacity + capacity = 1600 ∧ Nat.ofDigits 2 [0, 1, 1] = 6 ∧ Nat.ofDigits 2 [1, 1, 1, 1, 1] = 31 := ⟨Nat.sub_add_cancel h, by decide⟩

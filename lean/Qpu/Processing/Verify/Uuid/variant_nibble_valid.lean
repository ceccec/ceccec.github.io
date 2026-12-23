
namespace Qpu.Verify.Uuid

/-- ISO/IEC 9834-8 variant prefix invariant: the RFC 4122/9562 variant nibble `8 + v % 4` always lies in `8..11`
(`0x8..0xb`, binary `10xx`) for every low nibble `v`. Proved via `Nat.le_add_right`, `Nat.mod_lt`, `Nat.zero_lt_succ`,
`Nat.le_of_lt_succ` and `Nat.add_le_add_left`. -/
theorem variant_nibble_valid (v : Nat) :
    8 ≤ 8 + v % 4 ∧ 8 + v % 4 ≤ 11 := by
  refine ⟨Nat.le_add_right 8 _, ?_⟩
  exact Nat.add_le_add_left (Nat.le_of_lt_succ (Nat.mod_lt v (Nat.zero_lt_succ 3))) 8

end Qpu.Verify.Uuid

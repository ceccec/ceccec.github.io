
namespace Qpu.Verify.Uuid

/-- ISO/IEC 9834-8 version seal invariant: the modular-power version nibble `1 + ((r ^ 7) % 91) % 8` always lies in
`1..8` for every folded residue `r`. Proved via `Nat.le_add_right`, `Nat.mod_lt`, `Nat.zero_lt_succ` and
`Nat.add_comm`. -/
theorem version_nibble_valid (r : Nat) :
    1 ≤ 1 + ((r ^ 7) % 91) % 8 ∧ 1 + ((r ^ 7) % 91) % 8 ≤ 8 := by
  refine ⟨Nat.le_add_right 1 _, ?_⟩
  rw [Nat.add_comm]
  exact Nat.mod_lt _ (Nat.zero_lt_succ 7)

end Qpu.Verify.Uuid

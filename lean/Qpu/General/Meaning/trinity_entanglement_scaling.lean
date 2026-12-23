import Qpu.General.Combinatorics.choose
import Qpu.General.Meaning.choose_eq_nat_choose
import Qpu.General.Meaning.choose_fast_step

/-- Every qubit register of `t` qubits forms `choose t 3` GHZ trinities and `choose t 2` Bell pairs related by
`6 * choose t 3 = (t - 2) * (t * (t - 1))` (`choose_eq_nat_choose`, `choose_fast_step`, `Nat.choose_two_right`,
`Nat.mul_assoc`, `Nat.mul_comm`, `Nat.add_one_mul_choose_eq`, `Nat.choose_one_right`, `Nat.add_sub_cancel`,
`Nat.mul_left_comm`). -/
theorem trinity_entanglement_scaling (t : Nat) :
    3 * choose t 3 = (t - 2) * choose t 2 ∧ 2 * choose t 2 = t * (t - 1) := by
  refine ⟨choose_fast_step t 2, ?_⟩
  rw [choose_eq_nat_choose]
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 1
    rw [Nat.choose_one_right] at h
    rw [Nat.add_sub_cancel, Nat.mul_comm 2, ← h]

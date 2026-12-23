import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero
import Qpu.General.Sha3.b

theorem mintOf_add (a b : Nat) : mint (a + b) = mint a * mint b := by induction b with | zero => rw [Nat.add_zero, mintOf_zero, Nat.mul_one] | succ b ih => rw [Nat.add_succ, mintOf_succ, ih, mintOf_succ, Nat.mul_add]

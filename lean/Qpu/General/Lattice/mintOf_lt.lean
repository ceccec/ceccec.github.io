import Qpu.General.Lattice.mintOf_lt_succ
import Qpu.General.Mint.mint
import Qpu.General.Sha3.b

theorem mintOf_lt {a b : Nat} (h : a < b) : mint a < mint b := by induction b with | zero => exact (Nat.not_lt_zero a h).elim | succ b ih => cases Nat.eq_or_lt_of_le (Nat.le_of_lt_succ h) with | inl heq => subst heq; exact mintOf_lt_succ a | inr hlt => exact Nat.lt_trans (ih hlt) (mintOf_lt_succ b)

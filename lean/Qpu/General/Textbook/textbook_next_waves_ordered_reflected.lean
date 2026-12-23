import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_next_waves_ordered

/-- textbook_next_waves_ordered reflected by its shape (examples: repository-machine-next) -/
@[reflection] theorem textbook_next_waves_ordered_reflected (w v : Nat) : (w < v) ↔ (w + 1 ≤ v) := Iff.symm (textbook_next_waves_ordered w v)

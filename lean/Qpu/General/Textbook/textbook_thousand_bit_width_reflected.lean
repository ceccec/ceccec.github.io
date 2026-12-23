import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_thousand_bit_width

/-- textbook_thousand_bit_width reflected by its shape (examples: algorithm-factor-1000-bit, fold-speak-thousand, chat-thousand) -/
@[reflection] theorem textbook_thousand_bit_width_reflected (n : Nat) (hn : 1 ≤ n) : (n) = (Nat.log 2 (2 ^ n + 1)) := Eq.symm (textbook_thousand_bit_width n hn)

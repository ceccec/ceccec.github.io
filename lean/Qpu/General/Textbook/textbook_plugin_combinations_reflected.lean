import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_plugin_combinations

/-- textbook_plugin_combinations reflected by its shape -/
@[reflection] theorem textbook_plugin_combinations_reflected (n : Nat) : (2 ^ n) = (Fintype.card (Fin n → Bool)) := Eq.symm (textbook_plugin_combinations n)

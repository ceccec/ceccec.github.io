import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_binding_zero_hex_path

/-- textbook_binding_zero_hex_path reflected by its shape (examples: raid-binding0-mirror, raid-binding0-restore) -/
@[reflection] theorem textbook_binding_zero_hex_path_reflected (k : Nat) : (16 ^ k) = (Fintype.card (Fin k → Fin 16)) := Eq.symm (textbook_binding_zero_hex_path k)

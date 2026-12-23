import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_catalogue_prices

/-- textbook_catalogue_prices reflected by its shape (examples: stripe-variants-built) -/
@[reflection] theorem textbook_catalogue_prices_reflected (v c : Nat) : (v * c) = (Fintype.card (Fin v × Fin c)) := Eq.symm (textbook_catalogue_prices v c)

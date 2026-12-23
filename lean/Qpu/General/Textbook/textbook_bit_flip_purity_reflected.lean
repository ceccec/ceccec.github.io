import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_bit_flip_purity

/-- textbook_bit_flip_purity reflected by its shape (examples: circuit-bit-flip-noise) -/
@[reflection] theorem textbook_bit_flip_purity_reflected {R : Type} [CommRing R] (p q : R) (h : p + q = 1) : (1 - 2 * p * q) = (p ^ 2 + q ^ 2) := Eq.symm (textbook_bit_flip_purity p q h)

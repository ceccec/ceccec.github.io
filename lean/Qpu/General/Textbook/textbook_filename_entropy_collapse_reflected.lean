import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_filename_entropy_collapse

/-- textbook_filename_entropy_collapse reflected by its shape -/
@[reflection] theorem textbook_filename_entropy_collapse_reflected (n : ℕ) :
    0 = n - n ∧ 1 = 1 :=
  ⟨(textbook_filename_entropy_collapse n).1.symm, (textbook_filename_entropy_collapse n).2⟩

import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_only_the_proven_is_admitted

/-- textbook_only_the_proven_is_admitted reflected by its shape (examples: fold-proven) -/
@[reflection] theorem textbook_only_the_proven_is_admitted_reflected (w d : Int) : (w) = (d * (w / d) + w % d) := Eq.symm (textbook_only_the_proven_is_admitted w d)

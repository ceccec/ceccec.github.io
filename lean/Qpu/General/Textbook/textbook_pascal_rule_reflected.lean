import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_pascal_rule

/-- textbook_pascal_rule reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_pascal_rule_reflected (n k : Nat) : (Nat.choose n k + Nat.choose n (k + 1)) = (Nat.choose (n + 1) (k + 1)) := Eq.symm (textbook_pascal_rule n k)

import Qpu.General.Lattice.n
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Vocabulary

/-- A programming language: its terms. -/
inductive Term where
  | lit : Int → Term
  | add : Term → Term → Term
  | mul : Term → Term → Term





/-- The meaning of a term. -/
def Term.eval : Term → Int
  | .lit n => n
  | .add a b => a.eval + b.eval
  | .mul a b => a.eval * b.eval




end Vocabulary

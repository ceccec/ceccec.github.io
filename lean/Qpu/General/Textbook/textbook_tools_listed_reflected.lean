import Qpu.General.Sha3.l
import Qpu.General.Textbook.textbook_tools_listed

/-- textbook_tools_listed reflected by its shape (examples: e2e-plan-reads-every-tool) -/
@[reflection] theorem textbook_tools_listed_reflected  : ∀ l  : List ℕ, (l.length) = ((l.filter (fun _ => true)).length) := fun l  => Eq.symm ((textbook_tools_listed) l )

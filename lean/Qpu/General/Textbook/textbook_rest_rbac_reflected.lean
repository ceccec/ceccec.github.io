import Qpu.General.Textbook.textbook_rest_rbac

/-- textbook_rest_rbac reflected by its shape (examples: legal-court-role) -/
@[reflection] theorem textbook_rest_rbac_reflected (r : Nat) : (2 * r) = (Fintype.card (Bool × Fin r)) := Eq.symm (textbook_rest_rbac r)

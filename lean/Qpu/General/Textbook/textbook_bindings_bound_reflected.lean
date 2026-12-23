import Qpu.General.Textbook.textbook_bindings_bound

/-- textbook_bindings_bound reflected by its shape (examples: repository-predeploy) -/
@[reflection] theorem textbook_bindings_bound_reflected {M : Type*} [AddMonoid M] [IsLeftCancelAdd M] (needed declared missing : M) (h : declared + missing = needed) : (missing = 0) ↔ (declared = needed) := Iff.symm (textbook_bindings_bound needed declared missing h)

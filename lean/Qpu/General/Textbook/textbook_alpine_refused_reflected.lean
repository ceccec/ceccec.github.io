import Qpu.General.Textbook.textbook_alpine_refused

/-- textbook_alpine_refused reflected by its shape (examples: clone-alpine-eslint) -/
@[reflection] theorem textbook_alpine_refused_reflected (count : Nat) (σ : Nat) : σ - (count) = σ - (count + 0) := congrArg (σ - ·) (Eq.symm (textbook_alpine_refused count))

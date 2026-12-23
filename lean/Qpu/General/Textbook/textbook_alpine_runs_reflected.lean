import Qpu.General.Textbook.textbook_alpine_runs

/-- textbook_alpine_runs reflected by its shape (examples: clone-alpine-run) -/
@[reflection] theorem textbook_alpine_runs_reflected (count : Nat) (σ : Nat) (hσ0 : (count + 1) ≤ σ) : σ - (count + 1) < σ - (count) := Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_alpine_runs count) hσ0) (textbook_alpine_runs count)

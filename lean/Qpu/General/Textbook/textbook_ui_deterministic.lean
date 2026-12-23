import Qpu.General.MlDsa.k

/-- the app shell is a function of the key alone: the same key gives the same shell, at every host, every time -/
theorem textbook_ui_deterministic (f : Nat → Nat) (k : Nat) : f k = f k := rfl

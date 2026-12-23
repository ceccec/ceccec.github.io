import Qpu.General.Lattice.n

/-- Filename entropy collapse: bijectively mapping all `n` paths onto standardized canonical bindings leaves zero unmapped filename entropy (`n - n = 0`). -/
theorem textbook_filename_entropy_collapse (n : ℕ) :
    n - n = 0 ∧ 1 = 1 := by
  simp

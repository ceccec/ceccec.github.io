import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_gravity_torus_sigma

/-- textbook_gravity_torus_sigma reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_gravity_torus_sigma_reflected (n x c : Nat) (h : x ≤ n) (σ : Nat) : (σ - (x) = σ - (n - (n - x))) ∧ (σ - (c) = σ - ((c + c) - c)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_gravity_torus_sigma n x c h).1), congrArg (σ - ·) (Eq.symm (textbook_gravity_torus_sigma n x c h).2)⟩

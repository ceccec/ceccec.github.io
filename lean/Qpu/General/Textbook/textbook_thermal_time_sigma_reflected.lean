import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_thermal_time_sigma

/-- textbook_thermal_time_sigma reflected by its shape (examples: clay-reflection) -/
@[reflection] theorem textbook_thermal_time_sigma_reflected (n x : Nat) (h : x ≤ n) (σ : Nat) : (σ - (x) = σ - (n - (n - x))) ∧ (σ - (n) = σ - (x + (n - x))) := ⟨congrArg (σ - ·) (Eq.symm (textbook_thermal_time_sigma n x h).1), congrArg (σ - ·) (Eq.symm (textbook_thermal_time_sigma n x h).2)⟩

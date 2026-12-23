import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_search_resumes

/-- textbook_search_resumes reflected by its shape (examples: algorithm-factor-continues) -/
@[reflection] theorem textbook_search_resumes_reflected (start k m : Nat) (σ : Nat) : σ - (start + (k + m)) = σ - ((start + k) + m) := congrArg (σ - ·) (Eq.symm (textbook_search_resumes start k m))

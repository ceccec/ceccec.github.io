import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_benchmark_speedup_monotone

/-- textbook_benchmark_speedup_monotone reflected by its shape -/
@[reflection] theorem textbook_benchmark_speedup_monotone_reflected (b o : ℕ) (h : o ≤ b) :
    b = b - o + o :=
  (textbook_benchmark_speedup_monotone b o h).symm

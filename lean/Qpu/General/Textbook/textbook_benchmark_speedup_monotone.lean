import Qpu.General.Sha3.b

/-- QPU benchmark speedup monotonicity: subtracting measured optimised duration `o ≤ b` from baseline `b` preserves exact conserved latency budget (`b - o + o = b`). -/
theorem textbook_benchmark_speedup_monotone (b o : ℕ) (h : o ≤ b) :
    b - o + o = b :=
  Nat.sub_add_cancel h

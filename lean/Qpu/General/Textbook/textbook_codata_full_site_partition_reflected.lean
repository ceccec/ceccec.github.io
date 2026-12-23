import Qpu.General.Textbook.textbook_codata_full_site_partition

/-- textbook_codata_full_site_partition reflected by its shape -/
@[reflection] theorem textbook_codata_full_site_partition_reflected (σ : Nat) :
    σ - 63 = σ - (11 + 10 + 24 + 7 + 6 + 5) :=
  congrArg (σ - ·) (Eq.symm textbook_codata_full_site_partition)

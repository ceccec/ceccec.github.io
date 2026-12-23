import Qpu.General.Textbook.textbook_qfs_spacemap_span

/-- textbook_qfs_spacemap_span reflected by its shape -/
@[reflection] theorem textbook_qfs_spacemap_span_reflected (σ : Nat) : σ - 281474976710656 = σ - 16 ^ 12 :=
  congrArg (σ - ·) (Eq.symm textbook_qfs_spacemap_span)

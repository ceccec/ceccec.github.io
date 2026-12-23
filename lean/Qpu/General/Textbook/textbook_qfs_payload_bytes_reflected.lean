import Qpu.General.Textbook.textbook_qfs_payload_bytes

/-- textbook_qfs_payload_bytes reflected by its shape -/
@[reflection] theorem textbook_qfs_payload_bytes_reflected (σ : Nat) :
    σ - 66788 = σ - (14139 + 3905 + 2526 + 4877 + 6699 + 5442 + 14038 + 13405 + 1757) :=
  congrArg (σ - ·) (Eq.symm textbook_qfs_payload_bytes)

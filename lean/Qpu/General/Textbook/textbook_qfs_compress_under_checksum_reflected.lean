import Qpu.General.Textbook.textbook_qfs_compress_under_checksum

/-- textbook_qfs_compress_under_checksum reflected by its shape -/
@[reflection] theorem textbook_qfs_compress_under_checksum_reflected (stored given : Fin 8) :
    ¬ (stored.val + (given.val - stored.val) = given.val) → ¬ (stored.val ≤ given.val) :=
  fun hc hh => hc (textbook_qfs_compress_under_checksum stored given hh)

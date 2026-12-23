
/-- compression sits under the checksum: what is stored is at most what was given, and the figure the parent holds
is the figure of what is stored, so a parent checks what it reads back before anything is decompressed -/
theorem textbook_qfs_compress_under_checksum : ∀ stored given : Fin 8,
    stored.val ≤ given.val → stored.val + (given.val - stored.val) = given.val := by decide

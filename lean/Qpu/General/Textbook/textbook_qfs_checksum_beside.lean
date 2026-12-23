import Qpu.General.Octave.c

/-- the checksum is carried beside the address and never in place of it: the address is read back from the pair
whatever the checksum beside it holds, so a change of checksum is never a change of address -/
theorem textbook_qfs_checksum_beside : ∀ (a c : Fin 4), (a.val * 4 + c.val) / 4 = a.val := by decide

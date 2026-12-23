import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_qfs_checksum_beside

/-- textbook_qfs_checksum_beside reflected by its shape -/
@[reflection] theorem textbook_qfs_checksum_beside_reflected (a c : Fin 4) : a.val = (a.val * 4 + c.val) / 4 :=
  Eq.symm (textbook_qfs_checksum_beside a c)

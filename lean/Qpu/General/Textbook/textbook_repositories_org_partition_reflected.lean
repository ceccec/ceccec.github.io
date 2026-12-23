import Qpu.General.MlKem.q
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_repositories_org_partition

/-- textbook_repositories_org_partition reflected by its shape -/
@[reflection] theorem textbook_repositories_org_partition_reflected (q u c : ℕ) :
    q + (u + c) = q + u + c :=
  (textbook_repositories_org_partition q u c).symm

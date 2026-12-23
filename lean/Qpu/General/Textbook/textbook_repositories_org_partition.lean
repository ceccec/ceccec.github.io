import Qpu.General.MlKem.q
import Qpu.General.Octave.c

/-- Multi-org repository ecosystem partition: combining `quantumlib`, `uuidna` and `ceccec` repository counts associates without loss (`Nat.add_assoc`). -/
theorem textbook_repositories_org_partition (q u c : ℕ) :
    q + u + c = q + (u + c) :=
  Nat.add_assoc q u c

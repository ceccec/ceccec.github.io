import Qpu.General.Program.UuidProgram
import Qpu.General.Sha2

theorem step_keeps (p : UuidProgram) :
    (step p).handle = p.handle ∧ (step p).family = p.family ∧ (step p).hz = p.hz ∧ (step p).next = p.next :=
  ⟨rfl, rfl, rfl, rfl⟩

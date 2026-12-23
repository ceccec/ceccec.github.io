import Qpu.General.Koblitz.sqRun
import Qpu.General.Koblitz571.f571

namespace Koblitz

theorem k571_step_0 : sqRun f571 0x2 50 = 0x5e1b3ee3bbac6a26c38b6bc5d8ade02b0cc91c4e430fe2abf311cf41cd7e20f93212d682f4f3401575fe59ef318a36a268ef6f34df7f364b142ce5a3f295de72aa3369cedb142be := by decide +kernel

end Koblitz

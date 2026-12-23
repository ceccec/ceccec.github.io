import Qpu.General.Nist.installedPluginSuiteCount

namespace Nist

theorem lab_disciplines_complete :
    labDisciplines.length = 12 ∧ (labDisciplines.map Prod.fst).Nodup ∧
    labDisciplines.length ≤ installedPluginSuiteCount := by decide +kernel

end Nist

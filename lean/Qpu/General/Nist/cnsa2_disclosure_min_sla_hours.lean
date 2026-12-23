import Qpu.General.Nist.cnsa2MinSlaHours

namespace Nist

theorem cnsa2_disclosure_min_sla_hours :
    cnsa2DisclosureAgencies.foldl (fun acc p => min acc p.2) 72 = cnsa2MinSlaHours := by decide +kernel

end Nist

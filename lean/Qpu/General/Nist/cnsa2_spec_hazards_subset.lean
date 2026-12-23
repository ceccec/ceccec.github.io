
namespace Nist

theorem cnsa2_spec_hazards_subset :
    cnsa2SpecHazards.all (fun h => cnsa2SelfAuditCases.contains h) = true := by decide +kernel

end Nist

import Qpu.General.Nist.cnsa3ResidualCnsa2Vulns

namespace Nist

theorem cnsa3_verified_clean_of_cnsa2_vulns :
    cnsa3ResidualCnsa2Vulns = 0 ∧ cnsa3CoinPatches.length = 8 ∧
    (cnsa3CoinPatches.map Prod.snd).all (fun h => cnsa2SelfAuditCases.contains h) = true ∧
    cnsa2SpecHazards.all (fun h => (cnsa3CoinPatches.map Prod.snd).contains h) = true := by decide +kernel

end Nist

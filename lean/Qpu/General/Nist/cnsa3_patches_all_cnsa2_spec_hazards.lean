
namespace Nist

theorem cnsa3_patches_all_cnsa2_spec_hazards :
    cnsa2SpecHazards.all (fun h => (cnsa3CoinPatches.map Prod.snd).contains h) = true := by decide +kernel

end Nist


namespace Nist

theorem fips140_3_nv_backends_honest :
    fips140_3NvBackends.length = 5 ∧ (fips140_3NvBackends.map Prod.fst).Nodup ∧
    (fips140_3NvBackends.filter (fun p => p.2)).length = 3 ∧
    (fips140_3NvBackends.filter (fun p => !p.2)).length = 2 := by decide +kernel

end Nist

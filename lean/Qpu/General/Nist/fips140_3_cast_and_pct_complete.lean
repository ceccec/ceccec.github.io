
namespace Nist

theorem fips140_3_cast_and_pct_complete :
    fips140_3CastAlgorithms.length = 16 ∧ fips140_3CastAlgorithms.Nodup ∧
    fips140_3PctAlgorithms.length = 6 ∧ fips140_3PctAlgorithms.Nodup := by decide +kernel

end Nist

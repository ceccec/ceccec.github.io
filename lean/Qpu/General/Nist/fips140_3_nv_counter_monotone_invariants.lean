import Qpu.General.Nist.fips140_3NvCounterCanSign

namespace Nist

theorem fips140_3_nv_counter_monotone_invariants :
    fips140_3NvCounterCanSign 0 0 32 = true ∧
    fips140_3NvCounterCanSign 31 0 32 = true ∧
    fips140_3NvCounterCanSign 32 0 32 = false ∧
    fips140_3NvCounterCanSign 4 5 32 = false := by decide +kernel

end Nist

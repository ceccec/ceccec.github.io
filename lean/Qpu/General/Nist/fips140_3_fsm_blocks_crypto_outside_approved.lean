import Qpu.General.Nist.fips140_3CryptoAllowed
import Qpu.General.Nist.fips140_3ValidTransition

namespace Nist

theorem fips140_3_fsm_blocks_crypto_outside_approved :
    fips140_3FsmStates.length = 6 ∧ fips140_3FsmStates.Nodup ∧
    fips140_3CryptoAllowed "OPERATIONAL_APPROVED" = true ∧
    fips140_3CryptoAllowed "POWER_OFF" = false ∧
    fips140_3CryptoAllowed "POWER_ON_SELF_TEST" = false ∧
    fips140_3CryptoAllowed "OPERATIONAL_NON_APPROVED" = false ∧
    fips140_3CryptoAllowed "CRITICAL_ERROR" = false ∧
    fips140_3CryptoAllowed "ZEROIZED" = false ∧
    fips140_3ValidTransition "CRITICAL_ERROR" "OPERATIONAL_APPROVED" = false ∧
    fips140_3ValidTransition "ZEROIZED" "OPERATIONAL_APPROVED" = false ∧
    fips140_3ValidTransition "POWER_OFF" "OPERATIONAL_APPROVED" = false ∧
    fips140_3ValidTransition "POWER_ON_SELF_TEST" "OPERATIONAL_APPROVED" = true := by decide +kernel

end Nist

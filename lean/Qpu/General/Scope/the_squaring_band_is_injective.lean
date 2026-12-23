import Qpu.General.Scope.noCall
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessesPerHexbit

/-- The witnessed address is injective, decided band by band because the register carries exactly `coins`
formulas: inside either band two addresses that agree agree on the input they were given, and no address
of one band is ever an address of the other. Together those are injectivity over the whole span, and each
side is decided by the kernel rather than carried by a library lemma. -/
theorem the_squaring_band_is_injective :
    ∀ input < witnessesPerHexbit, ∀ argument < witnessesPerHexbit,
      tagged noCall input = tagged noCall argument → input = argument := by decide +kernel

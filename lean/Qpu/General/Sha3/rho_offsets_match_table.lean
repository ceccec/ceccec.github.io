import Qpu.General.Sha3.rhoOffset

namespace Sha3

/-- The rotation offsets of the walk are the ones Table 2 of the standard publishes. -/
theorem rho_offsets_match_table :
    rhoOffset 0 = 1 ∧ rhoOffset 1 = 3 ∧ rhoOffset 2 = 6 ∧ rhoOffset 3 = 10 ∧ rhoOffset 4 = 15
      ∧ rhoOffset 5 = 21 ∧ rhoOffset 6 = 28 ∧ rhoOffset 7 = 36 := by decide

end Sha3

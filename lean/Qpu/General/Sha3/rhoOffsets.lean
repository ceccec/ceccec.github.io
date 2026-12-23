import Qpu.General.Sha3.rhoOffset
import Qpu.General.Sha3.rounds

namespace Sha3

/-- The rotation offsets, one a round, in the order the walk visits the lanes. -/
def rhoOffsets : List Nat := (List.range rounds).map rhoOffset


end Sha3

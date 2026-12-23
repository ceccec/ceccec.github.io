import Qpu.Physics.PhysicalConstant.value

namespace Vocabulary

/-- One position of a word replaced. -/
def corrupt (word : List Nat) (position value : Nat) : List Nat := word.set position value



end Vocabulary

import Qpu.General.Advantage.uuidSides
import Qpu.Physics.Laureate.space

namespace Advantage

/-- A UUID is an address: thirty-two digits read it, one for each side, in a space of two to the power 128. A walk
to the same address steps through the space; the read costs its thirty-two digits. -/
theorem uuid_address : uuidGroups.sum = 32 ∧ uuidSides.length = 32 ∧ space uuidSides = 2 ^ 128 := by decide

end Advantage

import Qpu.General.Advantage.uuidSides
import Qpu.Physics.Laureate.space

namespace Advantage

theorem walk_at_last_uuid : (Receipt.mk uuidSides (space uuidSides - 1) []).walk = 2 ^ 128 := by decide

end Advantage

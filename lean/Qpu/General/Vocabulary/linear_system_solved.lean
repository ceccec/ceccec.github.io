import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.Vec

namespace Vocabulary

/-- 3.5.5 linear systems solving: the system has exactly one solution, and it is the one stated. -/
theorem linear_system_solved (v : Vec) : system.apply v = (5, 10) ↔ v = (1, 3) := by
  constructor
  · intro h
    have h1 : 2 * v.1 + 1 * v.2 = 5 := congrArg Prod.fst h
    have h2 : 1 * v.1 + 3 * v.2 = 10 := congrArg Prod.snd h
    exact Prod.ext (by show v.1 = 1; omega) (by show v.2 = 3; omega)
  · intro h; subst h; decide

end Vocabulary

import Qpu.General.Advantage.unrank
import Qpu.General.Advantage.unrank_mod
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.Laureate.space

namespace Advantage

/-- Every digit is read from the address itself: the digit of a side is the address over the space of the sides after it, modulo the side, and the sides after it read the same address. No remainder is carried from side to side, so each digit is one division and one remainder, the form a stylesheet computes (lean/tools/Css.lean). By Advantage.unrank_mod. -/
theorem unrank_cons_address (s : Nat) (rest : List Nat) (i : Nat) :
    unrank (s :: rest) i = (i / space rest) % s :: unrank rest i := by
  have h := unrank_mod rest 1 i
  rw [Nat.one_mul] at h
  simp only [unrank, h]

end Advantage

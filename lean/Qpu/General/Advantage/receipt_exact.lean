import Qpu.General.Advantage.Receipt
import Qpu.General.Advantage.rank
import Qpu.General.Advantage.rank_unrank
import Qpu.General.Advantage.unrank
import Qpu.Physics.Laureate.space

namespace Advantage

/-- A receipt that holds leads back to exactly its address: checking it needs its digits and no walk. -/
theorem receipt_exact (r : Receipt) (h : r.holds = true) : rank r.sizes r.digits = r.index := by
  unfold Receipt.holds at h
  rw [Bool.and_eq_true] at h
  have hi : r.index < space r.sizes := of_decide_eq_true h.1
  have hd : r.digits = unrank r.sizes r.index := eq_of_beq h.2
  rw [hd]
  exact rank_unrank r.sizes r.index hi

end Advantage

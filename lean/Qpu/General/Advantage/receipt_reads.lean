import Qpu.General.Advantage.Receipt
import Qpu.General.Advantage.unrank_length

namespace Advantage

/-- A receipt that holds made exactly one read for each side. -/
theorem receipt_reads (r : Receipt) (h : r.holds = true) : r.digits.length = r.reads := by
  unfold Receipt.holds at h
  rw [Bool.and_eq_true] at h
  rw [eq_of_beq h.2, unrank_length]
  rfl

end Advantage

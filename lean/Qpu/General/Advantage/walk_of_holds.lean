import Qpu.General.Advantage.Receipt
import Qpu.General.Advantage.rank
import Qpu.General.Advantage.receipt_exact

namespace Advantage

theorem walk_of_holds (r : Receipt) (h : r.holds = true) : r.walk = rank r.sizes r.digits + 1 := by
  rw [Receipt.walk, receipt_exact r h]

end Advantage

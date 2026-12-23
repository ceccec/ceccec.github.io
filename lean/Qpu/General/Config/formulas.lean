import Qpu.Application.Shor.shor
import Qpu.General.Koblitz.order
import Qpu.General.Textbook.textbook_factors_divide
import Qpu.General.Textbook.textbook_order_finding
import Qpu.General.Textbook.textbook_shor_reduction
import Qpu.General.Thousand.Formula
import Qpu.General.Thousand.formulas

namespace Config

/-- The formulas the connector solves. -/
def formulas : List Formula :=
  [ ⟨"order", ``textbook_order_finding, ["N", "a"]⟩
  , ⟨"shor", ``textbook_shor_reduction, ["N", "a", "order"]⟩
  , ⟨"factor", ``textbook_factors_divide, ["integer", "a"]⟩ ]


end Config

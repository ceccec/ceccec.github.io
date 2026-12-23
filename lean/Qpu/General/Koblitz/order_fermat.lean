import Qpu.General.Koblitz.fermat2
import Qpu.General.Koblitz.order

namespace Koblitz

/-- The derived order of each curve's base point passes Fermat's test to the base 2. -/
theorem order_fermat : fermat2 (order 233) = true ∧ fermat2 (order 283) = true ∧ fermat2 (order 409) = true ∧ fermat2 (order 571) = true := by decide +kernel

end Koblitz

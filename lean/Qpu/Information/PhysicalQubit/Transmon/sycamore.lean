import Qpu.Information.PhysicalQubit.Transmon.charging
import Qpu.Information.PhysicalQubit.Transmon.frequency
import Qpu.Processing.QuantumProcessor.ReadoutResonator

namespace Transmon

/-- Sycamore's measured 6 924 MHz and −208 MHz: 93.1 fF gives E_C/h = 208 MHz, E_J/h = 30 569 MHz gives f₀₁, past 50 E_C -/
theorem sycamore : charging 93100 208 ∧ frequency 30569 208 6924 ∧ 50 * 208 < 30569 := by decide +kernel

end Transmon
/-- info: 'Transmon.sycamore' does not depend on any axioms -/
#guard_msgs in #print axioms Transmon.sycamore

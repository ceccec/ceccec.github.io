import Qpu.Processing.QuantumProcessor.Coupler.cz

namespace Coupler

/-- Willow's measured CZ times, 42 ns and 37 ns, put the exchange coupling at 8.4 MHz and 9.5 MHz -/
theorem willow : cz 42 84 ∧ cz 37 95 := by decide

end Coupler

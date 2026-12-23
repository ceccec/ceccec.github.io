import Qpu.Processing.Qft.qftDepth
import Qpu.Processing.Qft.qftGates
import Qpu.Processing.Qft.qftStates
import Qpu.Processing.Qft.qftSwaps

/-- The textbook spot values, decided by the kernel as controls on the general laws. -/
theorem qft_all : qftGates 3 = 6 ∧ qftGates 4 = 10 ∧ qftSwaps 4 = 2 ∧ qftDepth 4 = 7 ∧ qftStates 4 = 16 := ⟨rfl, rfl, rfl, rfl, rfl⟩

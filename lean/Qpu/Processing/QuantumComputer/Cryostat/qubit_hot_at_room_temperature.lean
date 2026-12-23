import Qpu.Processing.QuantumComputer.Cryostat.coldEnough

namespace Cryostat

/-- at room temperature (300 K) the same qubit is far from cold: h·f is below k_B·T -/
theorem qubit_hot_at_room_temperature : ¬ coldEnough 5000000000 300000000 1 := by decide +kernel

end Cryostat
/-- info: 'Cryostat.qubit_hot_at_room_temperature' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_hot_at_room_temperature

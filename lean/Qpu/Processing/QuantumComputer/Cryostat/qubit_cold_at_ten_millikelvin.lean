import Qpu.Processing.QuantumComputer.Cryostat.coldEnough

namespace Cryostat

/-- at a mixing chamber of 10 mK, a qubit at 5 GHz, the floor of the 5-7 GHz band Sycamore operates in (arXiv:1910.11333, SI VI.2.1),, has h·f at least 19 times k_B·T -/
theorem qubit_cold_at_ten_millikelvin : coldEnough 5000000000 10000 19 := by decide +kernel

end Cryostat
/-- info: 'Cryostat.qubit_cold_at_ten_millikelvin' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.qubit_cold_at_ten_millikelvin

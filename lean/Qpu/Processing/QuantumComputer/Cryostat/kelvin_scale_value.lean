import Qpu.Processing.QuantumComputer.Cryostat.kelvinScale

namespace Cryostat

theorem kelvin_scale_value : kelvinScale = 10000000 := by decide +kernel

end Cryostat
/-- info: 'Cryostat.kelvin_scale_value' does not depend on any axioms -/
#guard_msgs in #print axioms Cryostat.kelvin_scale_value

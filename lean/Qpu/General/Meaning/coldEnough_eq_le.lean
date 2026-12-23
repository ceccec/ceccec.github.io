
namespace Cryostat

/-- `Cryostat.coldEnough f T r` holds iff `r * k_B * T * kelvinScale ≤ h * f`. -/
theorem Cryostat.coldEnough_eq_le (f T r : Nat) :
    Cryostat.coldEnough f T r = (r * PhysicalConstant.boltzmann_constant * T * Cryostat.kelvinScale ≤ PhysicalConstant.planck_constant * f) := rfl

end Cryostat

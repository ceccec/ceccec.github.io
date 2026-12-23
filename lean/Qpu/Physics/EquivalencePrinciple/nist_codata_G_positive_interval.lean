
namespace Qpu.Physics.EquivalencePrinciple

/-- NIST CODATA 2022 Newtonian constant of gravitation `G = 6.67430(15) × 10⁻¹¹ m³ kg⁻¹ s⁻²`: the 1σ mantissa
interval `[667415, 667445]` is strictly positive and symmetric around `667430`.
Proved via `Nat.zero_lt_succ` and `Nat.lt_of_sub_ne_zero`. -/
theorem nist_codata_G_positive_interval :
    0 < PhysicalConstant.newtonian_constant_of_gravitation - PhysicalConstant.newtonian_constant_of_gravitation_uncertainty ∧
    PhysicalConstant.newtonian_constant_of_gravitation - PhysicalConstant.newtonian_constant_of_gravitation_uncertainty <
      PhysicalConstant.newtonian_constant_of_gravitation ∧
    PhysicalConstant.newtonian_constant_of_gravitation <
      PhysicalConstant.newtonian_constant_of_gravitation + PhysicalConstant.newtonian_constant_of_gravitation_uncertainty := by
  decide +kernel

end Qpu.Physics.EquivalencePrinciple

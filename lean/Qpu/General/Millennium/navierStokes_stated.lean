
namespace Millennium

/-- Navier–Stokes existence and smoothness stated on Mathlib's `ContDiff`, `fderiv`, `InnerProductSpace.laplacianWithin`, `gradient`
and the Bochner integral, witnessed by `em`: it holds or fails. A solution proves it or its negation. Its instances rest on Mathlib's
`PiLp.innerProductSpace._proof_1`, `fact_one_le_two_ennreal`, `WithLp.instModuleFinite`, `FiniteDimensional.finiteDimensional_pi'`,
`Finite.of_fintype`, `FiniteDimensional.rclike_to_real`, `PiLp.completeSpace`, `Real.instCompleteSpace`, `PiLp.borelSpace`,
`instCountableFin`, `Real.borelSpace` and `instSecondCountableTopologyReal`. -/
theorem navierStokes_stated : NavierStokesExistenceSmoothness ∨ ¬NavierStokesExistenceSmoothness := em _

end Millennium

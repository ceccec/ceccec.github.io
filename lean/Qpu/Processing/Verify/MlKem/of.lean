import Mathlib.Probability.ProbabilityMassFunction.Constructions
import Mathlib.Probability.Distributions.Uniform
import Mathlib.Data.ZMod.Basic
import Mathlib.Data.Real.Basic
import Qpu.General.Lattice.quantum
import Qpu.General.Lattice.seed
import Qpu.General.MachineLearning.ExplainableAI.uniform
import Qpu.General.MlDsa.k
import Qpu.General.Thousand.bound
import Qpu.General.Vocabulary.model
import Qpu.Processing.QuantumAlgorithm.oracle
import Qpu.Processing.QuantumGate.X

namespace Qpu.Verify.MlKem
open PMF

instance of FIPS 203 for ML-KEM-768: polynomials of 256 coefficients in `ZMod 3329` multiplied in
`ZMod 3329[X]/(X²⁵⁶ + 1)`, k = 3, the matrix uniform (the XOF expanding the seed ρ modelled as uniform), secrets and
noise centred binomial with η₁ = η₂ = 2, and the message bit encoded as 1665; the compression of the ciphertext, a
public function of it, is left to the adversary.

What remains for IND-CCA2 of ML-KEM-768 is not modelled here: the Fujisaki-Okamoto transform with implicit rejection
in the (quantum) random oracle model, which turns this IND-CPA bound into the IND-CCA2 bound of the KEM, and the
decryption failure bound it needs. -/


end Qpu.Verify.MlKem

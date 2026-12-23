import Qpu.Application.Grover.groverIters
import Qpu.Application.Grover.groverSize
import Qpu.Application.Qaoa.qaoaParams
import Qpu.General.Combinatorics.factorial
import Qpu.General.Mint.mint
import Qpu.General.Thousand.Formula
import Qpu.Physics.EnergyGap.levelGap
import Qpu.Physics.EnergyGap.thermal
import Qpu.Processing.Annealing.chimera
import Qpu.Processing.Annealing.pegasus
import Qpu.Processing.Anyon.fibFusion
import Qpu.Processing.Anyon.isingFusion
import Qpu.Processing.Clifford.cliffordOrder
import Qpu.Processing.Clifford.symplectic
import Qpu.Processing.Fusion.fusionStates
import Qpu.Processing.Qft.qftDepth
import Qpu.Processing.Qft.qftGates
import Qpu.Processing.Qft.qftStates
import Qpu.Processing.Qft.qftSwaps
import Qpu.Processing.Stabilizer.paulis
import Qpu.Processing.Stabilizer.stabStates
import Qpu.Processing.Surfacecode.surfaceCorrectable
import Qpu.Processing.Surfacecode.surfacePhysical

namespace Thousand

/-- Every family formula of one size, family by family. Each never shrinks as the size grows, and each is unbounded. -/
def formulas : List Formula :=
  [ ⟨"Annealing", "chimera", chimera⟩, ⟨"Annealing", "pegasus", pegasus⟩
  , ⟨"Anyon", "fibFusion", fibFusion⟩, ⟨"Anyon", "isingFusion", isingFusion⟩
  , ⟨"Clifford", "symplectic", symplectic⟩, ⟨"Clifford", "cliffordOrder", cliffordOrder⟩
  , ⟨"Combinatorics", "factorial", factorial⟩
  , ⟨"Fusion", "fusionStates", fusionStates⟩
  , ⟨"Grover", "groverSize", groverSize⟩, ⟨"Grover", "groverIters", groverIters⟩
  , ⟨"Mint", "mint", mint⟩
  , ⟨"Physics", "levelGap", levelGap⟩, ⟨"Physics", "thermal", thermal⟩
  , ⟨"Qaoa", "qaoaParams", qaoaParams⟩
  , ⟨"Qft", "qftGates", qftGates⟩, ⟨"Qft", "qftSwaps", qftSwaps⟩, ⟨"Qft", "qftDepth", qftDepth⟩, ⟨"Qft", "qftStates", qftStates⟩
  , ⟨"Stabilizer", "stabStates", stabStates⟩, ⟨"Stabilizer", "paulis", paulis⟩
  , ⟨"Surfacecode", "surfacePhysical", surfacePhysical⟩, ⟨"Surfacecode", "surfaceCorrectable", surfaceCorrectable⟩ ]


end Thousand

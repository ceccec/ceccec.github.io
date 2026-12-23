import Qpu.General.Lattice.seed
import Qpu.Processing.Anyon.fibAux


def fibFusion (nn : Nat) : Nat := fibAux nn (seed - seed) seed

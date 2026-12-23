import Qpu.General.Lattice.amplitudes
import Qpu.General.Lattice.seed
import Qpu.General.Scope.fetches

theorem repeats_add_no_fetch : fetches seed = seed ∧ fetches amplitudes = seed := by decide +kernel

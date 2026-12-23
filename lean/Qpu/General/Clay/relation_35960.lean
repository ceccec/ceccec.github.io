import Qpu.General.AesGcm
import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.plane

/-- Combinatorics, Mint meet at 35960 (trivial self-equality conjunct dropped). -/
theorem relation_35960 : choose bits hexbit = choose bits plane := rfl

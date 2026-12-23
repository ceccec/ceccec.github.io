import Qpu.Application.Qaoa.qaoaParams
import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.vertices

/-- Combinatorics, Mint, Qaoa meet at 56 (trivial self-equality conjunct dropped). -/
theorem relation_56 : choose vertices n = qaoaParams plane := rfl

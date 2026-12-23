import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.vertices

/-- Combinatorics, Lattice, Mint, Qaoa, Qft, Shor meet at 28 (duplicate conjunct collapsed). -/
theorem relation_28 : plane = choose vertices coins := rfl

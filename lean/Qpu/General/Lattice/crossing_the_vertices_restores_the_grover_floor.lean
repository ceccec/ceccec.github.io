import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.handleQubits
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- Crossing as many public handles as the register has vertices restores the Grover floor: a handle
shows the register's bits, eight of them crossed stand at the mint of its vertices, and Grover halves
a key, so the width that floor asks is a coin's worth of it. The address is never published for this
to hold: an address names its own witnesses, so publishing one crosses nothing. -/
theorem crossing_the_vertices_restores_the_grover_floor :
    handleQubits = bits ∧ handleQubits * vertices = mint vertices
      ∧ coins * mint vertices = mint (vertices + seed) := by decide

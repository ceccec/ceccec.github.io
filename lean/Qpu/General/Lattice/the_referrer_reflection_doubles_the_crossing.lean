import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.handleQubits
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- REFERRER: the referrer doubles the crossing because it carries the same mask. Subject and referrer
each show the register's faces, the pair stands at twice them with none shared, and the bits they cross
together are a coin's worth of the Grover floor: the reflection pays, not a second secret. -/
theorem the_referrer_reflection_doubles_the_crossing :
    faces + faces = coins * faces
      ∧ coins * (handleQubits * vertices) = mint (vertices + seed)
      ∧ coins * faces = faces + faces := by decide

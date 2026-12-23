import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-! # Quantum OS · geometry
The variant that decides the system's own geometry against the register. One variant, one file: the handle space has
no scarcity to ration, so the smallest decidable unit takes its own address rather than sharing one.
-/

namespace QuantumOs

/-- The operating system's own geometry is the register's: the ten dimensions its CAD model renders are the
register's three and its seven rays together, reached a second and independent way as its eight octants and a
coin; the fourteen faces it witnesses on are the register's faces; the eight octants are the mint of the three;
and the six faces left when the eight triangles are taken are a coin's share of the three. Nothing is typed here:
every number is the register's, so the system that holds the products is measured by the lattice they are. -/
theorem the_operating_system_geometry_is_the_register :
    n + rays = 10
      ∧ vertices + coins = 10
      ∧ n + rays = vertices + coins
      ∧ faces = 14
      ∧ vertices = mint n
      ∧ faces - mint n = coins * n := by decide +kernel

end QuantumOs

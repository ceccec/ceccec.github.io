import Qpu.General.AesGcm
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-! # Quantum OS · handle
The variant that closes the system on one public handle: its octants against that handle's nibbles.
-/

namespace QuantumOs

/-- The octants are a handle's nibbles, so one public handle addresses the system's every octant exactly once, with
none spare and none short. -/
theorem the_operating_system_octants_are_one_handles_nibbles :
    mint n = vertices
      ∧ vertices * hexbit = bits
      ∧ bits / hexbit = vertices
      ∧ bits % hexbit = seed - seed := by decide +kernel

end QuantumOs

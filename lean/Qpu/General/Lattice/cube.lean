import Qpu.General.AesGcm
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mintOf_add

theorem cube : bits = vertices * hexbit := by rw [bits, vertices, hexbit, mintOf_add]

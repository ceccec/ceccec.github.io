import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- the Reed–Muller code RM(1, 3) = [8, 4, 4], its parameters stated in the register's own names and in no digit: its length is mint n = vertices, its dimension seed + n = hexbit, the constant together with the three coordinates, its minimum distance mint (n - seed) = hexbit again, so length, dimension and distance all land on the register's own vertices and hexbit, and it corrects (hexbit - seed) / coins = seed error. The unique-decoding bound this name once stated is textbook_bch_code's, which carries it still (examples: ftqc-all) -/
theorem textbook_reed_muller : mint n = vertices ∧ seed + n = hexbit ∧ mint (n - seed) = hexbit ∧ (hexbit - seed) / coins = seed := by decide

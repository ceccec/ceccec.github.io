import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- the Reed–Solomon code RS(255, 223), its parameters stated in the register's own names and in no digit: its field holds mint vertices symbols and the code the mint vertices - seed of them that are non-zero, its redundancy is bits, so d = n − k + 1 comes out as bits + seed and the code meets the Singleton bound with equality, which is what makes it maximum distance separable; it corrects bits / coins symbol errors, its dimension is recovered as mint vertices - seed - bits, and its length is one symbol short of its whole field. The unique-decoding bound this name once stated is textbook_steane's, which carries it still (examples: ftqc-all) -/
theorem textbook_reed_solomon_mds : mint vertices - seed - (mint vertices - seed - bits) + seed = bits + seed ∧ (bits + seed - seed) / coins = bits / coins ∧ mint vertices - seed - (bits + seed) + seed = mint vertices - seed - bits ∧ mint vertices - seed + seed = mint vertices := by decide

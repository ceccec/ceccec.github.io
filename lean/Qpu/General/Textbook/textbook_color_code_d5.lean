import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

/-- the distance-5 relations the triangular colour code is used at, stated in the register's own names and in no digit: its distance is hexbit + seed, it corrects coins errors, and a word coins away from one codeword is n from any other. What this does not decide is the lattice: the physical, logical and stabiliser counts of the triangular 4.8.8 colour code at this distance are stated nowhere in this tree, so they are a lead, and this name claims its distance and not its lattice. The unique-decoding bound it once stated is textbook_bch_code's, which carries it still (examples: ftqc-all) -/
theorem textbook_color_code_d5 : (hexbit + seed - seed) / coins = coins ∧ coins * coins + seed = hexbit + seed ∧ hexbit + seed - coins = n := by decide

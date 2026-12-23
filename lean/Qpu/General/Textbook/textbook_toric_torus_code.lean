import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

/-- the toric code [[18, 2, 3]], its parameters stated in the register's own names and in no digit: coins * n * n = faces + hexbit is the 18 physical qubits carried on the two square lattices of an n × n torus, (n - seed) / coins = seed the single error it corrects, coins * seed + seed = n the distance that states it, and coins * n * n / (n * n) = coins the two logical qubits its two independent cycles hold. The unique-decoding bound this name once stated is textbook_steane's, which carries it still (examples: ftqc-all) -/
theorem textbook_toric_torus_code : coins * n * n = faces + hexbit ∧ (n - seed) / coins = seed ∧ coins * seed + seed = n ∧ coins * n * n / (n * n) = coins := by decide

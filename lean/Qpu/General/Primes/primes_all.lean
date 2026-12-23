import Qpu.General.AesGcm
import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint
import Qpu.General.Primes.mersenne_127
import Qpu.General.Primes.mersenne_3
import Qpu.General.Primes.mersenne_31
import Qpu.General.Primes.mersenne_7
import Qpu.General.Primes.primorial_210
import Qpu.General.Primes.shor_factored
import Qpu.General.Primes.shor_modulus_binomial
import Qpu.General.Primes.twin_gap
import Qpu.General.Primes.twin_lower
import Qpu.General.Primes.twin_upper

/-- Every exhibited prime at once: the primes the lattice carries into the clay family's number-theory wing. -/
theorem primes_all : coins = 2 ∧ n = 3 ∧ mint coins - seed = 3 ∧ mint n - seed = 7 ∧ bits - seed = 31 ∧ mint rays - seed = 127 ∧ rays * (faces - seed) = 91 ∧ rays * (faces - seed) = choose faces coins ∧ faces - n = 11 ∧ faces - seed = 13 ∧ (faces - seed) - (faces - n) = coins ∧ coins * n * (n + coins) * rays = 210 :=
  ⟨coins_two, n_eq, mersenne_3, mersenne_7, mersenne_31, mersenne_127, shor_factored, shor_modulus_binomial, twin_lower, twin_upper, twin_gap, primorial_210⟩

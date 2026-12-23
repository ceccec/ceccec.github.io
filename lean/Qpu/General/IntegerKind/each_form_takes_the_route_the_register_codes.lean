import Qpu.General.IntegerKind.fermatAt
import Qpu.General.IntegerKind.kindCode
import Qpu.General.IntegerKind.mersenneAt
import Qpu.General.IntegerKind.semiprimeWitness
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

/-- Each form takes the route the register codes for it. -/
theorem each_form_takes_the_route_the_register_codes :
    kindCode (fermatAt seed) = n ∧ kindCode (mersenneAt n) = coins ∧ kindCode semiprimeWitness = hexbit := by decide +kernel

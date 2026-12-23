import Qpu.General.IntegerKind.kindCode
import Qpu.General.IntegerKind.semiprimeWitness
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed

/-- An integer of no such form takes no route, which is what lets the door answer a caller who was never asked for a type. -/
theorem an_integer_of_no_form_takes_no_route :
    kindCode (semiprimeWitness + n) = seed - seed ∧ seed - seed = 0 := by decide +kernel

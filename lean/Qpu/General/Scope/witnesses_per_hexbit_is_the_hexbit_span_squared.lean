import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Mint.mint
import Qpu.General.Scope.witnessesPerHexbit

theorem witnesses_per_hexbit_is_the_hexbit_span_squared : witnessesPerHexbit = mint hexbit * mint coins := by decide +kernel

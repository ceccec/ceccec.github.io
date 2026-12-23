import Qpu.General.Lattice.bits
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.vertices

/-- A cell is as many folders deep as the register has vertices: one nibble a folder. -/
def cellDepth : Nat := vertices

/-- A program's name is as many nibbles long as the register has bits. -/
def addressNibbles : Nat := bits

/-- A cell names its program at the hexbit's width: the path spends `cellDepth` nibbles, one a folder, and the name
spends `addressNibbles`, which is the same geometry `hexbit` times over, exactly and with nothing left. Both params
are the register's own, taken from `Lattice` where `coins` is `seed + seed`, `hexbit` is `mint coins` and `bits` is
`mint (n + coins)`, so the depth and the length are derived where the register derives them and declared nowhere
twice. An earlier draft of this file read the same two numbers off the names `"coin"` and `"vertices"`, which
declared them a second time; that is recycled here, since a param belongs to the register and not to a spelling. -/
theorem a_cell_names_its_program_at_the_hexbit_width :
    cellDepth = vertices ∧ addressNibbles = bits
      ∧ addressNibbles = cellDepth * hexbit
      ∧ addressNibbles / cellDepth = hexbit
      ∧ addressNibbles % cellDepth = vertices - vertices := by decide +kernel

/-- info: 'a_cell_names_its_program_at_the_hexbit_width' depends on axioms: [propext, Classical.choice, Quot.sound] -/
#guard_msgs in #print axioms a_cell_names_its_program_at_the_hexbit_width


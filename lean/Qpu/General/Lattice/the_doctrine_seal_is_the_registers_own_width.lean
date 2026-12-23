import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n

/-- DOCTRINE: the seal over the text that programs an agent is taken at the register's own width. A
handle's bits times a hexbit times the trinity is the digest's width, twelve handles' worth, and it is
wider than the address it seals, so the seal is derived from the content and never a pasted digest. -/
theorem the_doctrine_seal_is_the_registers_own_width :
    bits * hexbit * n = 384
      ∧ (bits * hexbit * n) / bits = hexbit * n
      ∧ bits * hexbit - hexbit - coins < bits * hexbit * n := by decide

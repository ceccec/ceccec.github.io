import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Leads.leadCells
import Qpu.General.Mint.mint

theorem the_lead_cell_grid_is_the_registers_own_product :
    leadCells = 432 ∧ mint (coins * coins) = 16 ∧ n * n * n = 27 := by decide +kernel

import Qpu.General.Lattice.coins
import Qpu.General.Lattice.radar
import Qpu.General.Lattice.scanner

theorem scanner_radar : scanner + radar = coins := by decide

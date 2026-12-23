import Qpu.General.Lattice.coins
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays

/-- the primorial 2 · 3 · 5 · 7 (210) equals coins · n · (n + coins) · rays. -/
theorem primorial_210 : coins * n * (n + coins) * rays = 210 := rfl

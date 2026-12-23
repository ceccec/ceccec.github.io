import Qpu.Application.Shor.period
import Qpu.Application.Shor.shorBase
import Qpu.Application.Shor.shorModulus
import Qpu.General.Lattice.coins

theorem all_shor : period shorBase shorModulus % coins = 0 := rfl

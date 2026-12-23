import Qpu.General.Lattice.hexbit
import Qpu.General.Mint.mint

namespace Config

/-- `Config.coinQubitSpace` equals `mint hexbit`. -/
theorem Config.coinQubitSpace_eq_mint : Config.coinQubitSpace = mint hexbit := rfl

end Config

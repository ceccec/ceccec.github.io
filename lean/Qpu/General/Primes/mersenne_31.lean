import Qpu.General.AesGcm
import Qpu.General.Lattice.seed

/-- the Mersenne prime 2^5 − 1 (31) equals bits − seed. -/
theorem mersenne_31 : bits - seed = 31 := rfl

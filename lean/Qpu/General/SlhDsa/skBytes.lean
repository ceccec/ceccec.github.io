import Qpu.General.Lattice.n

namespace SlhDsa

/-- A private key: the secret seed and the secret PRF beside the public key (§9.1). -/
def skBytes (n : Nat) : Nat := 4 * n

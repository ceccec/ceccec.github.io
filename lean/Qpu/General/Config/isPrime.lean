import Qpu.General.Lattice.n
import Qpu.General.Sha2

namespace Config

def isPrime (n : Nat) : Bool := 2 ≤ n && (List.range n).all fun d => d < 2 || n % d != 0


end Config

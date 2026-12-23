
namespace Sha3

/-- The capacity of an instance of security strength `s`: a coin for each bit of it (§4). -/
def capacity (s : Nat) : Nat := _root_.coins * s

end Sha3

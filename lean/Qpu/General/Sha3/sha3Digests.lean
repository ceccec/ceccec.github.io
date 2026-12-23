
namespace Sha3

/-- The four digest lengths SHA-3 is defined at, each a count of the register's bits (§6.1). -/
def sha3Digests : List Nat := [(_root_.vertices - _root_.seed) * _root_.bits, _root_.vertices * _root_.bits, (_root_.faces - _root_.coins) * _root_.bits, (_root_.faces + _root_.coins) * _root_.bits]

end Sha3

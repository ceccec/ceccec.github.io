
namespace Sha3

/-- The two security strengths SHAKE is defined at, each a count of the register's bits (§6.2). -/
def shakeStrengths : List Nat := [_root_.hexbit * _root_.bits, _root_.vertices * _root_.bits]


end Sha3

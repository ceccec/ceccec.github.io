
namespace Sha3

/-- The bits appended to a message before pad10*1: `01` for SHA-3 (§6.1). -/
def sha3Domain : List Nat := [_root_.seed - _root_.seed, _root_.seed]

end Sha3

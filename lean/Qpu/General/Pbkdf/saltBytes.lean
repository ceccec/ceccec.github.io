
namespace Pbkdf

/-- The salt floor: half the register's bits in bytes, which is 128 bits (§5.1). -/
def saltBytes : Nat := _root_.bits / _root_.coins


end Pbkdf

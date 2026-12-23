
namespace Pbkdf

/-- The blocks a derived key may span: the counter is the register's bits wide (§5.3). -/
def maxBlocks : Nat := _root_.mint _root_.bits - _root_.seed

end Pbkdf

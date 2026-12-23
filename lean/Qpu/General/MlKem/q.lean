
namespace MlKem

/-- The modulus of the ring: one past thirteen of the register's byte spans (§2.4.1). -/
def q : Nat := (_root_.faces - _root_.seed) * _root_.mint _root_.vertices + _root_.seed

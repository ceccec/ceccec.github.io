import Qpu.General.Xecdh

namespace Ed448

/-- The field of Ed448, its exponents counted in the register's bits (RFC 7748 §4.2). -/
def p448 : Nat :=
  _root_.mint (_root_.faces * _root_.bits) - _root_.mint ((_root_.vertices - _root_.seed) * _root_.bits) - _root_.seed

end Ed448

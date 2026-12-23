
namespace Ed448

/-- The bytes an encoded point or scalar takes: the field and the byte above it (§5.2.2). -/
def encodedBytes : Nat := (_root_.faces * _root_.bits + _root_.vertices) / _root_.vertices

end Ed448

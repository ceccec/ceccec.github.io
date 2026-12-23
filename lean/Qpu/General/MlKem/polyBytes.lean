
namespace MlKem

/-- The bytes one polynomial takes, at twelve bits a coefficient over a byte span of them. -/
def polyBytes : Nat := _root_.mint _root_.vertices * (_root_.faces - _root_.coins) / _root_.vertices

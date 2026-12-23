
namespace Pbkdf

/-- The iteration floor SP 800-132 states (§5.2). -/
def iterations : Nat := _root_.mint _root_.vertices * _root_.hexbit - (_root_.faces + _root_.vertices + _root_.coins)


end Pbkdf

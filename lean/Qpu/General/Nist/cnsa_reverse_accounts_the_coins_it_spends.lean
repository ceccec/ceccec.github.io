import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- The reverse accounted in coins, so the balance holds in both directions: the descent from the apex
is a coin raised to the levels it crosses, which is the mint of those levels, so the base carried up by
that factor is the apex and the apex divided by it is the base. -/
theorem cnsa_reverse_accounts_the_coins_it_spends :
    _root_.coins ^ _root_.hexbit = _root_.mint _root_.hexbit
      ∧ cnsaRungKeyBits _root_.seed * _root_.mint _root_.hexbit
          = cnsaRungKeyBits (_root_.hexbit + _root_.seed)
      ∧ cnsaRungKeyBits (_root_.hexbit + _root_.seed) / _root_.mint _root_.hexbit
          = cnsaRungKeyBits _root_.seed := by decide +kernel

end Nist

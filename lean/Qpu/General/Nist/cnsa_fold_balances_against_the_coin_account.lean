import Qpu.General.Nist.cnsaRungKeyBits

namespace Nist

/-- With the coins accounted, the fold is the base times the mint of the levels less one: the base is
carried, not counted twice. Dividing the fold by the base returns that same count, so the ledger reads
the same climbing or descending. -/
theorem cnsa_fold_balances_against_the_coin_account :
    cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
        + cnsaRungKeyBits _root_.hexbit
      = cnsaRungKeyBits _root_.seed * (_root_.mint _root_.hexbit - _root_.seed)
      ∧ (cnsaRungKeyBits _root_.seed + cnsaRungKeyBits _root_.coins + cnsaRungKeyBits _root_.n
          + cnsaRungKeyBits _root_.hexbit) / cnsaRungKeyBits _root_.seed
        = _root_.mint _root_.hexbit - _root_.seed := by decide +kernel

end Nist

import Qpu.General.Sha3.sha3Domain
import Qpu.General.Sha3.shakeDomain
import Qpu.General.Sha3.suffix

namespace Sha3

/-- The bits are the coins: SHAKE's domain credits a hexbit and SHA-3's a single seed, and the two
suffixes stand apart by the register's bits less its vertices and a seed back. -/
theorem the_bits_are_the_coins :
    shakeDomain.sum = _root_.hexbit ∧ sha3Domain.sum = _root_.seed
      ∧ suffix shakeDomain - suffix sha3Domain
        = _root_.bits - _root_.mint _root_.n + _root_.seed := by decide

end Sha3

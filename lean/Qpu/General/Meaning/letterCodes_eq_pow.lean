import Qpu.General.Lattice.n

namespace Iso

/-- `letterCodes` computes `26 ^ letters` using Mathlib `Nat.pow`. -/
theorem Iso.letterCodes_eq_pow (n : Nat) : Iso.letterCodes n = 26 ^ n := rfl

end Iso

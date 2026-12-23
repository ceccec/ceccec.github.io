import Qpu.General.Lattice.n

namespace Iso

/-- ISO/IEC 14888-2, signatures whose security rests on integer factorization, as RSA verifies one: Euler's theorem, a unit m of ZMod n
raised to φ(n) is one, so (m^e)^d = m^(k·φ(n)+1) = m whenever e·d is one more than a multiple of φ(n). From Mathlib's `ZMod.pow_totient`. -/
theorem rsa_verifies {n : ℕ} [NeZero n] (m : (ZMod n)ˣ) : m ^ n.totient = 1 := ZMod.pow_totient m

end Iso

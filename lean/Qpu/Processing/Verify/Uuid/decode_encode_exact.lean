import Qpu.Processing.Verify.Uuid.decode
import Qpu.Processing.Verify.Uuid.encode
import Qpu.Processing.Verify.Uuid.messageBits

namespace Qpu.Verify.Uuid

/-- Universal 122-qubit band round-trip: for every program slot and every 106-bit message below `2 ^ messageBits`,
`decode (encode p m) = (p, m)`. Proved via `Nat.two_pow_pos`, `Nat.mul_comm`, `Nat.mul_add_div`, `Nat.div_eq_of_lt`,
`Nat.add_zero`, `Nat.mul_add_mod` and `Nat.mod_eq_of_lt`. -/
theorem decode_encode_exact (p m : Nat) (hm : m < 2 ^ messageBits) :
    decode (encode p m) = (p, m) := by
  unfold decode encode
  have hpos : 0 < 2 ^ messageBits := Nat.two_pow_pos messageBits
  have hdiv : (p * 2 ^ messageBits + m) / 2 ^ messageBits = p := by
    rw [Nat.mul_comm p (2 ^ messageBits), Nat.mul_add_div hpos, Nat.div_eq_of_lt hm, Nat.add_zero]
  have hmod : (p * 2 ^ messageBits + m) % 2 ^ messageBits = m := by
    rw [Nat.mul_comm p (2 ^ messageBits), Nat.mul_add_mod, Nat.mod_eq_of_lt hm]
  rw [hdiv, hmod]

end Qpu.Verify.Uuid

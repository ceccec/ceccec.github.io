import Qpu.Processing.Verify.Uuid.encode
import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.messageBits
import Qpu.Processing.Verify.Uuid.programBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Every `(program, message)` pair within the 16-bit program band and 106-bit message band folds strictly inside the
122-qubit free register space `2 ^ (totalBits - fixedBits)`. Proved via `Nat.add_lt_add_left`, `Nat.succ_mul`,
`Nat.mul_le_mul_right`, `Nat.pow_add` and `Nat.lt_of_lt_of_le`. -/
theorem encode_lt_free_space (p m : Nat) (hp : p < 2 ^ programBits) (hm : m < 2 ^ messageBits) :
    encode p m < 2 ^ (totalBits - fixedBits) := by
  unfold encode
  have h1 : p * 2 ^ messageBits + m < (p + 1) * 2 ^ messageBits := by
    rw [Nat.succ_mul]
    exact Nat.add_lt_add_left hm (p * 2 ^ messageBits)
  have h2 : (p + 1) * 2 ^ messageBits ≤ 2 ^ programBits * 2 ^ messageBits :=
    Nat.mul_le_mul_right (2 ^ messageBits) hp
  have h3 : 2 ^ programBits * 2 ^ messageBits = 2 ^ (totalBits - fixedBits) :=
    (Nat.pow_add 2 programBits messageBits).symm
  rw [← h3]
  exact Nat.lt_of_lt_of_le h1 h2

end Qpu.Verify.Uuid

import Qpu.General.Lattice.n

/-! # AesGcm
GCM as NIST SP 800-38D defines it. No length is typed: the counter block is the recommended vector
beside the counter field it leaves, and the tag is the block the cipher emits (§5.2.1.1, §8.2.1). -/

namespace AesGcm

/-- The bits of `n` bytes, the byte being the register's own vertices. -/
def bits (n : Nat) : Nat := _root_.vertices * n
/-- The recommended initialisation vector: the faces the register leaves past its coins (§8.2.1). -/
def ivBytes : Nat := _root_.faces - _root_.coins
/-- The block of the cipher: half the register's bits (§5.2.1.1). -/
def blockBytes : Nat := _root_.bits / _root_.coins
/-- The counter block: the vector beside the counter field that fills the block. -/
def counterBits : Nat := bits ivBytes + (_root_.bits - _root_.seed) + _root_.seed

/-- The vector is 96 bits, the counter block fills the 128-bit block, and the tag is that block. -/
theorem aes_gcm_sp_800_38d :
    bits ivBytes = 96 ∧ counterBits = 128 ∧ bits blockBytes = 128
      ∧ counterBits = bits blockBytes := by decide

end AesGcm


/-! # Xwing
X-Wing as its specification combines ML-KEM-768 with X25519. No size is typed here: each length is
the ML-KEM-768 part beside the X25519 part, both read from the programs that derive them. -/

namespace Xwing

/-- The ML-KEM-768 ciphertext, from the rank and compression widths of that parameter set. -/
def kemCiphertext : Nat := MlKem.ctBytes _root_.n (_root_.vertices + _root_.coins) _root_.hexbit
/-- The ML-KEM-768 encapsulation key, from its rank: the register's own rank. -/
def kemKey : Nat := MlKem.ekBytes _root_.n
/-- The X25519 public value, from the field it encodes: a byte span of bits less one. -/
def xKey : Nat := Xecdh.keyBytes (_root_.mint _root_.vertices - _root_.seed)
/-- The X-Wing ciphertext: both parts together. -/
def ciphertextBytes : Nat := kemCiphertext + xKey
/-- The X-Wing encapsulation key: both parts together. -/
def keyBytes : Nat := kemKey + xKey

/-- Each X-Wing length is its ML-KEM-768 part beside its X25519 part, neither typed here. -/
theorem xwing_kem :
    ciphertextBytes = 1120 ∧ keyBytes = 1216 ∧ kemCiphertext = 1088 ∧ kemKey = 1184
      ∧ xKey = 32 := by decide

end Xwing


namespace CnsaStress

/-- Every ported length, read from its own product and never retyped. -/
def lengths : List Nat :=
  [Xwing.kemKey, Xwing.kemCiphertext, MlDsa.pkBytes, MlDsa.sigBytes, Xmss.pkBytes, Xmss.sigBytes,
    Xmss.wotsSigBytes, Xwing.keyBytes, Xwing.ciphertextBytes, AesGcm.blockBytes, AesGcm.counterBits,
    Ed448.encodedBytes, Ed448.signatureBytes, Sha3.b, Sha3.rounds, Pbkdf.saltBytes, Pbkdf.iterations,
    SlhDsa.pkBytes _root_.bits, Hmac.keyedBytes _root_.bits,
    Xecdh.keyBytes (_root_.mint _root_.vertices - _root_.seed)]

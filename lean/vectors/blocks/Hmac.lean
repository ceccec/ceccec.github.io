import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.MlDsa.k
import Qpu.General.Vocabulary.inner
def hmacKey (code klen k : Nat) : Nat :=
  if klen ≤ hashBlock code then k <<< (8 * (hashBlock code - klen)) else hashBE code klen k <<< (8 * (hashBlock code - hashLen code))
def hmacT (code klen k mlen m macLen : Nat) : Nat :=
  let bl := hashBlock code
  let k0 := hmacKey code klen k
  let inner := hashBE code (bl + mlen) (((k0 ^^^ rep 0x36 bl) <<< (8 * mlen)) ||| m)
  hashBE code (bl + hashLen code) (((k0 ^^^ rep 0x5c bl) <<< (8 * hashLen code)) ||| inner) >>> (8 * (hashLen code - macLen))

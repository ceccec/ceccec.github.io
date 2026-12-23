import Qpu.General.AesGcm

namespace Hmac

/-- The bytes a keyed hash holds: the block it pads and the digest it emits. -/
def keyedBytes (d : Nat) : Nat := blockBytes d + d

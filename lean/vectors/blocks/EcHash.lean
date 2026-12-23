import Qpu.General.AesGcm
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Vocabulary.inner
def revDGo (n len : Nat) : Nat → Nat → Nat
  | 0, acc => acc
  | f + 1, acc =>
    let a := Nat.lor (Nat.shiftLeft acc 8) (Nat.land (Nat.shiftRight n (Nat.mul 8 (Nat.sub (Nat.sub len 1) f))) 255)
    if a = a then revDGo n len f a else acc
def revD (len n : Nat) : Nat := revDGo n len len 0
def spongeBits (r dom dl bits m n : Nat) : Nat :=
  let nb := (bits + dl + 8 * r) / (8 * r)
  squeezeGo r ((n + r - 1) / r) (absorbGo r (m ||| (dom <<< bits) ||| (1 <<< (8 * r * nb - 1))) nb nb (List.replicate 25 0)) 0 0 % 2 ^ (8 * n)
def toLE (bits m : Nat) : Nat := revD (bits / 8) (m >>> (bits % 8)) ||| ((m % 2 ^ (bits % 8)) <<< (8 * (bits / 8)))
def hashLen (code : Nat) : Nat :=
  match code with | 1 => 32 | 2 => 48 | 3 => 64 | 4 => 28 | 5 => 28 | 6 => 32 | 7 => 28 | 8 => 32 | 9 => 48 | 10 => 64 | 11 => 32 | _ => 64
def hashBlock (code : Nat) : Nat :=
  match code with | 1 => 64 | 2 => 128 | 3 => 128 | 4 => 64 | 5 => 128 | 6 => 128 | 7 => 144 | 8 => 136 | 9 => 104 | 10 => 72 | 11 => 168 | _ => 136
def hashBits (code bits m : Nat) : Nat :=
  let la := m <<< ((8 - bits % 8) % 8)
  match code with
  | 1 => sha256T H256 bits la 32
  | 2 => shaT H384 bits la 48
  | 3 => shaT H512 bits la 64
  | 4 => sha256T H224 bits la 28
  | 5 => shaT H512_224 bits la 28
  | 6 => shaT H512_256 bits la 32
  | _ => revD (hashLen code) (spongeBits (hashBlock code) (if code ≤ 10 then 6 else 0x1F) (if code ≤ 10 then 3 else 5) bits (toLE bits m) (hashLen code))
def hashBE (code len m : Nat) : Nat := hashBits code (8 * len) m
def rep (b n : Nat) : Nat := b * ((2 ^ (8 * n) - 1) / 255)
def hmac (code klen k mlen m : Nat) : Nat :=
  let bl := hashBlock code
  let k0 := k <<< (8 * (bl - klen))
  let inner := hashBE code (bl + mlen) (((k0 ^^^ rep 0x36 bl) <<< (8 * mlen)) ||| m)
  hashBE code (bl + hashLen code) (((k0 ^^^ rep 0x5c bl) <<< (8 * hashLen code)) ||| inner)
def rmx (rvl rv mbits m : Nat) : Nat × Nat :=
  let plen := if rvl ≤ mbits + 1 then 1 else rvl - mbits
  let mb := mbits + plen
  let c := mb / rvl
  let rem := mb % rvl
  let x := ((m <<< plen) ||| (1 <<< (plen - 1))) ^^^ (((rv * ((2 ^ (rvl * c) - 1) / (2 ^ rvl - 1))) <<< rem) ||| (rv % 2 ^ rem))
  (rvl + mb + 16, (((rv <<< mb) ||| x) <<< 16) ||| rvl)

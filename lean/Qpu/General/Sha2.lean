import Qpu.General.AesGcm
import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.General.Sha3.rounds
import Qpu.General.Sha3.w
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.PhysicalConstant.bytes
import Qpu.Processing.QuantumGate.g
/-! # Sha2
SHA-2 as NIST FIPS 180-4 §4 to §6 defines it, in Lean's core alone. No constant is typed that the standard derives: each
round constant and initial hash is the fractional part of a square or cube root of a prime (§4.2.2, §5.3.3), computed here
by an exact integer root, and the digest lengths the library states are the lengths of the digests this computes. -/

namespace Sha2

/-- The integer k-th root of n: the largest r with r ^ k ≤ n, by bisection. -/
def iroot (k n : Nat) : Nat :=
  let rec go : Nat → Nat → Nat → Nat
    | 0, lo, _ => lo
    | f + 1, lo, hi =>
      if hi ≤ lo + 1 then lo
      else
        let mid := (lo + hi) / 2
        if mid ^ k ≤ n then go f mid hi else go f lo mid
  go (n.log2 + 2) 0 (2 ^ (n.log2 / k + 1))

/-- Whether n is prime, by trial division. -/
def isPrime (n : Nat) : Bool := 2 ≤ n && (List.range (n - 2)).all fun d => n % (d + 2) != 0

/-- The first c primes. -/
def primes (c : Nat) : List Nat := ((List.range 512).filter isPrime).take c

/-- The first `bits` bits of the fractional part of the k-th root of the prime p. -/
def rootFrac (k bits p : Nat) : Nat := iroot k (p * 2 ^ (k * bits)) % 2 ^ bits

/-- The round constants of SHA-256: the cube roots of the first 64 primes (§4.2.2). -/
def k256 : List Nat := (primes 64).map (rootFrac 3 32)
/-- The round constants of SHA-384 and SHA-512: the cube roots of the first 80 primes (§4.2.3). -/
def k512 : List Nat := (primes 80).map (rootFrac 3 64)
/-- The initial hash of SHA-256: the square roots of the first 8 primes (§5.3.3). -/
def h256 : List Nat := (primes 8).map (rootFrac 2 32)
/-- The initial hash of SHA-512: the square roots of the first 8 primes (§5.3.5). -/
def h512 : List Nat := (primes 8).map (rootFrac 2 64)
/-- The initial hash of SHA-384: the square roots of the ninth to sixteenth primes (§5.3.4). -/
def h384 : List Nat := ((primes 16).drop 8).map (rootFrac 2 64)

/-- The word size, round count, rotation amounts and round constants one SHA-2 function takes. -/
structure Params where
  w : Nat
  rounds : Nat
  s0 : Nat × Nat × Nat
  s1 : Nat × Nat × Nat
  l0 : Nat × Nat × Nat
  l1 : Nat × Nat × Nat
  k : List Nat

/-- SHA-256's parameters (§4.1.2). -/
def p256 : Params := { w := 32, rounds := 64, s0 := (2, 13, 22), s1 := (6, 11, 25), l0 := (7, 18, 3), l1 := (17, 19, 10), k := k256 }
/-- SHA-384's and SHA-512's parameters (§4.1.3). -/
def p512 : Params := { w := 64, rounds := 80, s0 := (28, 34, 39), s1 := (14, 18, 41), l0 := (1, 8, 7), l1 := (19, 61, 6), k := k512 }

/-- Rotate the w-bit word x right by n. -/
def rotr (w x n : Nat) : Nat := ((x >>> n) ||| (x <<< (w - n))) % 2 ^ w
/-- Addition modulo 2 ^ w. -/
def add (w a b : Nat) : Nat := (a + b) % 2 ^ w
/-- The upper-case sigma: three rotations xored. -/
def bigSigma (w x : Nat) (r : Nat × Nat × Nat) : Nat := rotr w x r.1 ^^^ rotr w x r.2.1 ^^^ rotr w x r.2.2
/-- The lower-case sigma: two rotations and a shift xored. -/
def smallSigma (w x : Nat) (r : Nat × Nat × Nat) : Nat := rotr w x r.1 ^^^ rotr w x r.2.1 ^^^ (x >>> r.2.2)
/-- Choose: x selects between y and z. -/
def ch (w x y z : Nat) : Nat := (x &&& y) ^^^ ((2 ^ w - 1 - x) &&& z)
/-- Majority of three words. -/
def maj (x y z : Nat) : Nat := (x &&& y) ^^^ (x &&& z) ^^^ (y &&& z)

/-- The message schedule of one block of sixteen words. -/
def schedule (P : Params) (blk : List Nat) : Array Nat :=
  (List.range (P.rounds - 16)).foldl (fun a i =>
    let t := i + 16
    a.push (add P.w (add P.w (add P.w (smallSigma P.w a[t-2]! P.l1) a[t-7]!) (smallSigma P.w a[t-15]! P.l0)) a[t-16]!)) blk.toArray

/-- One round over the eight working words. -/
def step (P : Params) (W : Array Nat) (s : List Nat) (t : Nat) : List Nat :=
  match s with
  | [a, b, c, d, e, f, g, h] =>
    let t1 := add P.w (add P.w (add P.w (add P.w h (bigSigma P.w e P.s1)) (ch P.w e f g)) (P.k.getD t 0)) W[t]!
    let t2 := add P.w (bigSigma P.w a P.s0) (maj a b c)
    [add P.w t1 t2, a, b, c, add P.w d t1, e, f, g]
  | _ => s

/-- One block compressed into the chaining value. -/
def compress (P : Params) (h : List Nat) (blk : List Nat) : List Nat :=
  let W := schedule P blk
  let s := (List.range P.rounds).foldl (step P W) h
  (h.zip s).map fun (x, y) => add P.w x y

/-- The message padded as §5.1 states (a one bit, zeros, the length in bits) and cut into blocks of sixteen words. -/
def toBlocks (P : Params) (m : List Nat) : List (List Nat) :=
  let bb := P.w * 2
  let lenBytes := P.w / 4
  let zeros := (bb - (m.length + 1 + lenBytes) % bb) % bb
  let bits := 8 * m.length
  let lenField := (List.range lenBytes).map fun i => (bits >>> (8 * (lenBytes - 1 - i))) % 256
  let padded := m ++ [128] ++ List.replicate zeros 0 ++ lenField
  (List.range (padded.length / bb)).map fun i => (padded.drop (i * bb)).take bb

/-- A block's sixteen big-endian words. -/
def words (P : Params) (blk : List Nat) : List Nat :=
  (List.range 16).map fun i => ((blk.drop (i * (P.w / 8))).take (P.w / 8)).foldl (fun a b => a * 256 + b) 0

/-- The first `out` bytes of the final chaining value. -/
def digest (P : Params) (iv : List Nat) (out : Nat) (m : List Nat) : List Nat :=
  let h := (toBlocks P m).foldl (fun h blk => compress P h (words P blk)) iv
  let bytes := h.flatMap fun x => (List.range (P.w / 8)).map fun i => (x >>> (P.w - 8 - 8 * i)) % 256
  bytes.take out

/-- SHA-256 of a byte list. -/
def sha256 (m : List Nat) : List Nat := digest p256 h256 32 m
/-- SHA-384 of a byte list. -/
def sha384 (m : List Nat) : List Nat := digest p512 h384 48 m
/-- SHA-512 of a byte list. -/
def sha512 (m : List Nat) : List Nat := digest p512 h512 64 m

/-- A byte list read as one big-endian number. -/
def toNat (bs : List Nat) : Nat := bs.foldl (fun a b => a * 256 + b) 0
/-- The length of a byte list in bits: a byte is eight bits. -/
def bitLength (bs : List Nat) : Nat := 8 * bs.length
/-- The three bytes of the message abc, the example message of FIPS 180-4 Appendix B. -/
def abc : List Nat := "abc".toList.map Char.toNat

theorem sha256_abc : toNat (sha256 abc) = 0xba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad := by decide +kernel

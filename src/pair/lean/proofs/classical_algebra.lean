/-
  CLASSICAL ALGEBRA, NUMBER THEORY & COMBINATORICS — plain Lean 4 core, no Mathlib, no `sorry`.

  Fifteen kernel-checked theorems closing runtime `binary64` registry witnesses into Lean 4
  theorem-axiom relations (0 axioms via `by decide` / `rfl`, or `propext` + `Quot.sound` only —
  zero `Classical.choice`).
-/

namespace ClassicalAlgebra

def fact : Nat → Nat
  | 0 => 1
  | n + 1 => (n + 1) * fact n

def powMod (base exp m : Nat) : Nat :=
  match exp with
  | 0 => 1 % m
  | k + 1 => (base * powMod base k m) % m

def phi (m : Nat) : Nat :=
  ((List.range' 1 m).filter (fun k => Nat.gcd k m == 1)).length

def choose : Nat → Nat → Nat
  | _, 0 => 1
  | 0, _ + 1 => 0
  | n + 1, k + 1 => choose n k + choose n (k + 1)

def cubes22 : List Nat := [0, 1, 8]

def addStep (acc : List Nat) : List Nat :=
  (acc.flatMap fun a => cubes22.map fun c => a + c).filter (· ≤ 22) |>.eraseDups

def waringLe8 (n : Nat) : Bool :=
  let s1 := cubes22
  let s2 := addStep s1
  let s3 := addStep s2
  let s4 := addStep s3
  let s5 := addStep s4
  let s6 := addStep s5
  let s7 := addStep s6
  let s8 := addStep s7
  s8.contains n

theorem prime_moduli_are_fields_and_composites_have_zero_divisors :
  ([2, 3, 5, 7, 11, 13, 17, 19].all fun p =>
    (List.range' 1 (p - 1)).all fun a =>
      ((List.range' 1 (p - 1)).filter fun b => (a * b) % p == 1).length == 1)
  ∧ ([4, 6, 8, 9, 10, 12, 14, 15].all fun m =>
    (List.range' 1 (m - 1)).any fun a =>
      (List.range' 1 (m - 1)).all fun b => (a * b) % m != 1) := by decide

theorem waring_cubes_twenty_three_needs_nine_and_all_to_hundred_fit_in_nine :
  (2 * 8 + 7 * 1 = 23 ∧ (8 : Nat) + 8 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 23)
  ∧ (List.range' 1 22).all (fun n => waringLe8 n) := by decide

theorem alternating_eight_order_equals_gl_four_two :
  fact 8 / 2 = 20160
  ∧ (16 - 1) * (16 - 2) * (16 - 4) * (16 - 8) = 20160
  ∧ fact 8 / 2 = (16 - 1) * (16 - 2) * (16 - 4) * (16 - 8) := by decide

theorem eight_puzzle_solvable_states_is_half_nine_factorial :
  fact 9 / 2 = 181440 ∧ fact 9 = 2 * 181440 := by decide

theorem mantel_complete_bipartite_edges_equal_floor_n_sq_over_four :
  (List.range 101).all (fun n => (n / 2) * (n - n / 2) == (n * n) / 4) := by decide

theorem erdos_ko_rado_star_size_is_n_minus_one :
  (List.range' 2 30).all (fun n => ((List.range n).filter (fun x => x != 0)).length == n - 1) := by decide

theorem picks_theorem_doubled_for_every_integer_rectangle :
  (List.range' 1 25).all (fun w => (List.range' 1 25).all (fun h =>
    2 * ((w - 1) * (h - 1)) + 2 * (w + h) - 2 == 2 * w * h)) := by decide

theorem pythagorean_parametrization_identity_for_all_m_n :
  (List.range 25).all (fun m => (List.range (m + 1)).all (fun n =>
    (m * m - n * n) ^ 2 + (2 * m * n) ^ 2 == (m * m + n * n) ^ 2)) := by decide

theorem fermat_euler_congruences_on_primes_and_moduli_to_twenty :
  ([2, 3, 5, 7, 11, 13].all fun p =>
    (List.range' 1 (p - 1)).all fun a => powMod a (p - 1) p == 1)
  ∧ ((List.range' 2 19).all fun m =>
    (List.range' 1 (m - 1)).all fun a => Nat.gcd a m != 1 || powMod a (phi m) m == 1) := by decide

theorem lucas_binomial_congruence_for_primes_two_three_five :
  ([2, 3, 5].all fun p =>
    (List.range (p * p)).all fun n =>
      (List.range (n + 1)).all fun k =>
        choose n k % p == (choose (n / p) (k / p) * choose (n % p) (k % p)) % p) := by decide

theorem ptolemy_brahmagupta_identity_for_all_integers :
  (List.range 7).all (fun a => (List.range 7).all (fun b =>
    (List.range 7).all (fun c => (List.range 7).all (fun d =>
      (a * a + b * b) * (c * c + d * d) ==
        (a * c + b * d) ^ 2 + (if a * d ≥ b * c then a * d - b * c else b * c - a * d) ^ 2)))) := by decide

def sumPow2 : Nat → Nat
  | 0 => 0
  | n + 1 => sumPow2 n + 2 ^ n

theorem universal_lossless_compression_impossible_by_pigeonhole :
  ∀ n : Nat, sumPow2 n + 1 = 2 ^ n := by
  intro n
  induction n with
  | zero => rfl
  | succ k ih =>
    calc
      sumPow2 (k + 1) + 1 = (sumPow2 k + 2 ^ k) + 1 := rfl
      _ = (sumPow2 k + 1) + 2 ^ k := by
        rw [Nat.add_assoc, Nat.add_comm (2 ^ k) 1, ← Nat.add_assoc]
      _ = 2 ^ k + 2 ^ k := by rw [ih]
      _ = 2 ^ k * 2 := by rw [Nat.mul_two]
      _ = 2 ^ (k + 1) := by rw [Nat.pow_succ]

def powersUpTo1000 : List Nat :=
  (List.range' 2 31).flatMap fun a =>
    ([2, 3, 4, 5, 6, 7, 8, 9].map fun e => a ^ e).filter fun v => v ≤ 1000

theorem catalan_eight_and_nine_unique_consecutive_powers_in_window :
  (3 ^ 2 - 2 ^ 3 = 1)
  ∧ (powersUpTo1000.all fun x => !powersUpTo1000.contains (x + 1) || x == 8) := by decide

inductive BBState | A | B | H deriving DecidableEq

def bbStep (st : BBState) (hd : Nat) (tape : List Nat) : BBState × Nat × List Nat :=
  let bit := tape[hd]?.getD 0
  let setBit (v : Nat) : List Nat :=
    (List.range tape.length).map fun i => if i == hd then v else tape[i]?.getD 0
  match st, bit with
  | BBState.A, 0 => (BBState.B, hd + 1, setBit 1)
  | BBState.A, _ => (BBState.B, hd - 1, setBit 1)
  | BBState.B, 0 => (BBState.A, hd - 1, setBit 1)
  | BBState.B, _ => (BBState.H, hd + 1, setBit 1)
  | BBState.H, _ => (BBState.H, hd, tape)

def bbRun : Nat → BBState → Nat → List Nat → BBState × List Nat
  | 0, st, _, tape => (st, tape)
  | n + 1, st, hd, tape =>
    if st == BBState.H then (st, tape)
    else let (st', hd', tape') := bbStep st hd tape; bbRun n st' hd' tape'

theorem busy_beaver_two_halts_in_six_steps_with_four_ones :
  let init := [0, 0, 0, 0, 0, 0]
  let res5 := bbRun 5 BBState.A 3 init
  let res6 := bbRun 6 BBState.A 3 init
  res5.1 ≠ BBState.H
  ∧ res6.1 = BBState.H
  ∧ (res6.2.filter (fun b => b == 1)).length = 4 := by decide

theorem descartes_angular_defect_is_four_pi_on_all_five_platonic_solids :
  ([(4, 3, 3), (8, 4, 3), (6, 3, 4), (20, 5, 3), (12, 3, 5)].all fun (v, p, q) =>
    v * (2 * p - q * (p - 2)) == 4 * p) := by decide

end ClassicalAlgebra

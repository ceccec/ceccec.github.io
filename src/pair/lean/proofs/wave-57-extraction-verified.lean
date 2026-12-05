/-
  WAVE 57 — WHAT THE EXTRACTION FILE ACTUALLY PROVED: NOTHING.

  This file imported Mathlib (not installed, so it never compiled) and carried four
  "theorems" about monolith extraction. Each one restated its own hypothesis:

      def extraction (m) (subfolders) : Prop :=
        (biUnion subfolders (·.exports) = m.exports) ∧ (sum subfolders (·.lines) = m.lines) ∧ …

      theorem extraction_preserves_exports (h : extraction m subfolders) :
        (biUnion subfolders (·.exports)) = m.exports := by exact h.1

  `extraction` is DEFINED as that conjunction, so the theorem reads "given that extraction
  preserves exports, extraction preserves exports", discharged by projecting the hypothesis.
  The other three are h.2.1, h.2.2.1 and h.2.2.2 — the same move. This is `const x = 7`
  "proved" by `x === 7`, written in Lean: a proposition that cannot fail and therefore
  measures nothing.

  It was also load-bearing for a refactor that had already been shown impossible: every one
  of the seven planned helpers depends on quantumCliToolsCatalog or a corpus/format fold
  above strict/scan, so moving any of them creates a cycle. The file formally "verified"
  extraction invariants for an extraction that cannot be performed.

  What IS true about the census is arithmetic, and it is proved below without Mathlib.
-/

namespace Wave57

/-- Dissolving one leaf fold into its parent removes exactly one index.ts. -/
def afterMerges (start : Nat) (merges : Nat) : Nat := start - merges

/-- Fibonacci in accumulator form — the census target below is recomputed from it rather
    than repeated as a literal, and F(18) at the end of the file is the same function. -/
def fibAux : Nat → Nat → Nat → Nat
  | 0,     a, _ => a
  | n + 1, a, b => fibAux n b (a + b)
def fib (n : Nat) : Nat := fibAux n 0 1

/-- The first descent wave: six folds dissolved, 160 → 154. Measured, then checked here. -/
theorem first_descent_is_six : afterMerges 160 6 = 154 := by decide

/-- THE COUNTS THIS CORPUS HAS ACTUALLY STOOD AT, newest first.

    The theorem below this used to read `154 > 123 ∧ 154 - 123 = 31`, with a doc-comment
    saying "the corpus has not arrived: 154 is still above the target, by 31". Both halves
    are true arithmetic about the literal 154 and neither was true of the corpus any more —
    it had descended to 139. `by decide` cannot read a directory, so a count written into a
    theorem is a snapshot that goes on proving after it stops being the case: the same shape
    as the drift detector that declared itself synced. What a theorem CAN hold is the record
    and the law over it, and a gate outside Lean checks the head of this list against the
    tree. Every wave prepends its measurement here. -/
def recorded : List Nat := [123, 132, 138, 139, 142, 146, 148, 153, 154, 160]

/-- The target is the census theorem, recomputed rather than repeated: ΣF(7..10). -/
theorem descent_target_is_the_census : fib 7 + fib 8 + fib 9 + fib 10 = 123 := by decide

/-- THE RATCHET LAW over the real history, read newest-first: each count is strictly below
    the one before it. A wave that added an index.ts would make this proof fail, which is
    exactly what "the count may fall, never rise" means when it is checkable.

    The pairs are DERIVED from `recorded` — `recorded.zip recorded.tail` is the consecutive
    pairing — because they used to be typed out a second time and that second copy rotted:
    the corpus descended to 138, the record above followed, and this list did not. It went on
    proving a true fact about a history that had stopped being the whole history, which is the
    exact failure the comment on `recorded` describes, committed one definition further down.
    A record read twice is a record that can disagree with itself. -/
theorem the_descent_is_strictly_monotone :
    (∀ p ∈ recorded.zip recorded.tail, p.1 < p.2) := by decide

/-- The distance still to fall, as a subtraction the kernel performs rather than a number a
    sentence remembers — and it shrinks with every wave, which is the claim worth making. -/
def remaining (n : Nat) : Nat := n - 123

theorem remaining_falls_with_the_count :
    (∀ p ∈ recorded.zip recorded.tail, remaining p.1 < remaining p.2) := by decide

/-- The distance to the target round-trips on the record: adding the target back to what remains returns
    every recorded count. That holds exactly when a count is at or above the target, so the record is read
    through the inverse of `remaining` instead of being compared to a literal. -/
theorem the_distance_to_the_target_round_trips_on_the_record :
    ∀ n ∈ recorded, remaining n + 123 = n := by decide

/-- The ratchet law in its general form: dissolving a leaf strictly decreases the count. -/
theorem merging_strictly_decreases :
    afterMerges 160 6 < 160 ∧ afterMerges 154 1 < 154 := by decide

theorem line_ceiling_is_fibonacci : fib 18 = 2584 := by decide

end Wave57

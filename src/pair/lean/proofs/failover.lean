/-!
# One name, several candidates: the first that verifies answers, and the rest are named

Owner, 2026-12-07: "let this be functionality of mcp via the theorems". That day the one address this machine's
resolver returned for a host stopped answering while the host's other addresses worked. The work went on by asking
another address for the same name and letting TLS verify the name. This file is the rule that made that safe, stated
on a model the TypeScript mirrors (`resolveAcross`, src/pair/enforcement/failover):

* a **candidate** is anything that might answer for one name — a network address for a host, a holder of a file;
* an **attempt** asks one candidate and gets an answer or nothing (it timed out, it refused the connection);
* an answer counts only when it is **accepted** — the certificate names the host, the bytes match the digest.

The candidates are tried in order. The first whose answer is accepted is returned; every candidate tried before it is
recorded as refused. The verdict is one of three values: true (a verified answer), false (candidates were tried and
every one was refused), null (there was nothing to try — unmeasured, never "wrong").

Lean 4 core only: no Mathlib, no `sorry`.
-/

namespace Failover

/-- What trying the candidates gave: the one that answered, with what it said, and every candidate refused before it. -/
structure Outcome (α β : Type) where
  chosen : Option (α × β)
  refused : List α

/-- A candidate's answer counts only when it is accepted; no answer and an unaccepted answer are the same nothing. -/
def verified {α β : Type} (attempt : α → Option β) (accepts : β → Bool) (a : α) : Option β :=
  match attempt a with
  | none => none
  | some b =>
    match accepts b with
    | true => some b
    | false => none

/-- Try the candidates in order: the first verified answer is returned, every candidate before it is refused. -/
def resolveAcross {α β : Type} (attempt : α → Option β) (accepts : β → Bool) : List α → Outcome α β
  | [] => ⟨none, []⟩
  | a :: rest =>
    match verified attempt accepts a with
    | some b => ⟨some (a, b), []⟩
    | none => ⟨(resolveAcross attempt accepts rest).chosen, a :: (resolveAcross attempt accepts rest).refused⟩

/-- The verdict has three values: true — a verified answer; false — candidates were tried and every one was refused;
    null — nothing was tried, so nothing was measured. -/
def verdict {α β : Type} (o : Outcome α β) : Option Bool :=
  match o.chosen, o.refused with
  | some _, _ => some true
  | none, [] => none
  | none, _ :: _ => some false

section Laws

variable {α β : Type} (attempt : α → Option β) (accepts : β → Bool)

theorem a_verified_answer_was_given_and_accepted (a : α) (b : β) :
    verified attempt accepts a = some b → attempt a = some b ∧ accepts b = true := by
  unfold verified
  cases attempt a with
  | none => intro h; cases h
  | some x =>
    show (match accepts x with | true => some x | false => none) = some b → some x = some b ∧ accepts b = true
    cases hx : accepts x with
    | false => intro h; cases h
    | true => intro h; cases h; exact ⟨rfl, hx⟩

theorem an_accepted_answer_is_verified (a : α) (b : β) :
    attempt a = some b → accepts b = true → verified attempt accepts a = some b := by
  intro ha hb
  unfold verified
  rw [ha]
  show (match accepts b with | true => some b | false => none) = some b
  rw [hb]

theorem the_step_that_accepts (a : α) (b : β) (rest : List α) (h : verified attempt accepts a = some b) :
    resolveAcross attempt accepts (a :: rest) = ⟨some (a, b), []⟩ := by
  unfold resolveAcross
  rw [h]

theorem the_step_that_refuses (a : α) (rest : List α) (h : verified attempt accepts a = none) :
    resolveAcross attempt accepts (a :: rest)
      = ⟨(resolveAcross attempt accepts rest).chosen, a :: (resolveAcross attempt accepts rest).refused⟩ := by
  conv => lhs; unfold resolveAcross
  rw [h]

/-- 1. SOUND — whatever is returned came from a candidate that was offered, and its answer was accepted. -/
theorem what_is_returned_was_accepted : ∀ (cs : List α) (a : α) (b : β),
    (resolveAcross attempt accepts cs).chosen = some (a, b) → a ∈ cs ∧ attempt a = some b ∧ accepts b = true
  | [], _, _, h => by cases h
  | c :: rest, a, b, h => by
    cases hv : verified attempt accepts c with
    | some x =>
      have given := a_verified_answer_was_given_and_accepted attempt accepts c x hv
      rw [the_step_that_accepts attempt accepts c x rest hv] at h
      have h' : some (c, x) = some (a, b) := h
      cases h'
      exact ⟨List.Mem.head _, given⟩
    | none =>
      rw [the_step_that_refuses attempt accepts c rest hv] at h
      have ih := what_is_returned_was_accepted rest a b h
      exact ⟨List.Mem.tail _ ih.1, ih.2⟩

/-- 2. COMPLETE — if any candidate gives an accepted answer, something is returned. -/
theorem one_accepting_candidate_is_enough : ∀ (cs : List α) (a : α) (b : β),
    a ∈ cs → attempt a = some b → accepts b = true → (resolveAcross attempt accepts cs).chosen ≠ none
  | [], _, _, hmem, _, _ => by cases hmem
  | c :: rest, a, b, hmem, ha, hb => by
    cases hv : verified attempt accepts c with
    | some x =>
      rw [the_step_that_accepts attempt accepts c x rest hv]
      intro h; cases h
    | none =>
      have good := an_accepted_answer_is_verified attempt accepts a b ha hb
      rw [the_step_that_refuses attempt accepts c rest hv]
      cases hmem with
      | head =>
        rw [hv] at good
        cases good
      | tail _ hrest => exact one_accepting_candidate_is_enough rest a b hrest ha hb

/-- 3. FIRST WINS — the refused list is exactly the candidates before the one returned, and none of them verified:
    the answer comes from the earliest accepting candidate, so the order of the list is the policy. -/
theorem the_earliest_accepting_candidate_wins : ∀ (cs : List α) (a : α) (b : β),
    (resolveAcross attempt accepts cs).chosen = some (a, b) →
      (∃ post, cs = (resolveAcross attempt accepts cs).refused ++ a :: post) ∧
      ∀ x, x ∈ (resolveAcross attempt accepts cs).refused → verified attempt accepts x = none
  | [], _, _, h => by cases h
  | c :: rest, a, b, h => by
    cases hv : verified attempt accepts c with
    | some x =>
      rw [the_step_that_accepts attempt accepts c x rest hv] at h ⊢
      have h' : some (c, x) = some (a, b) := h
      cases h'
      exact ⟨⟨rest, rfl⟩, fun _ hx => by cases hx⟩
    | none =>
      rw [the_step_that_refuses attempt accepts c rest hv] at h ⊢
      have ih := the_earliest_accepting_candidate_wins rest a b h
      refine ⟨?_, ?_⟩
      · cases ih.1 with
        | intro post hpost => exact ⟨post, congrArg (List.cons c) hpost⟩
      · intro x hx
        cases hx with
        | head => exact hv
        | tail _ hrest => exact ih.2 x hrest

/-- 4. HONEST REFUSAL — when nothing is returned, the refused list is the candidate list itself: every candidate is
    named, in order, as many times as it was offered, and none of them verified. -/
theorem nothing_returned_names_every_candidate : ∀ (cs : List α),
    (resolveAcross attempt accepts cs).chosen = none →
      (resolveAcross attempt accepts cs).refused = cs ∧ ∀ x, x ∈ cs → verified attempt accepts x = none
  | [], _ => ⟨rfl, fun _ hx => by cases hx⟩
  | c :: rest, h => by
    cases hv : verified attempt accepts c with
    | some x =>
      rw [the_step_that_accepts attempt accepts c x rest hv] at h
      have h' : some (c, x) = none := h
      cases h'
    | none =>
      rw [the_step_that_refuses attempt accepts c rest hv] at h ⊢
      have ih := nothing_returned_names_every_candidate rest h
      refine ⟨congrArg (List.cons c) ih.1, ?_⟩
      intro x hx
      cases hx with
      | head => exact hv
      | tail _ hrest => exact ih.2 x hrest

/-- 5. NULL IS A VALUE — the verdict is null exactly when there was no candidate to try: unreachable-because-untried
    is unmeasured, and it is never reported as false. -/
theorem the_verdict_is_null_exactly_when_nothing_was_tried : ∀ (cs : List α),
    verdict (resolveAcross attempt accepts cs) = none ↔ cs = []
  | [] => ⟨fun _ => rfl, fun _ => rfl⟩
  | c :: rest => by
    constructor
    · intro h
      cases hv : verified attempt accepts c with
      | some x =>
        rw [the_step_that_accepts attempt accepts c x rest hv] at h
        have h' : some true = none := h
        cases h'
      | none =>
        rw [the_step_that_refuses attempt accepts c rest hv] at h
        cases hc : (resolveAcross attempt accepts rest).chosen with
        | some p =>
          rw [hc] at h
          have h' : some true = none := h
          cases h'
        | none =>
          rw [hc] at h
          have h' : some false = none := h
          cases h'
    · intro h; cases h

end Laws

/-- A verdict is exactly one of true, false and null — there is no fourth value for a result to hide in. -/
theorem a_verdict_is_true_false_or_null : ∀ v : Option Bool, v = some true ∨ v = some false ∨ v = none
  | some true => Or.inl rfl
  | some false => Or.inr (Or.inl rfl)
  | none => Or.inr (Or.inr rfl)

/-! ## The shared table

The TypeScript `resolveAcross` is held to this model on the rows below: `verify:failover` reads them from this file,
runs each through the TypeScript, and refuses on any difference. A candidate is a number; it answers when it is listed
in `answers`, and its answer is accepted when it is listed in `accepted`. -/

/-- candidates · those that answer · those whose answer is accepted · the one returned · those refused · the verdict -/
structure Case where
  candidates : List Nat
  answers : List Nat
  accepted : List Nat
  chosen : Option Nat
  refused : List Nat
  verdict : Option Bool

def run (c : Case) : Outcome Nat Nat :=
  resolveAcross (fun a => if c.answers.contains a then some a else none) (fun b => c.accepted.contains b) c.candidates

def holds (c : Case) : Bool :=
  ((run c).chosen.map (fun p => p.1) == c.chosen) && ((run c).refused == c.refused) && (verdict (run c) == c.verdict)

def table : List Case := [
  ⟨[], [], [], none, [], none⟩,
  ⟨[1], [1], [1], some 1, [], some true⟩,
  ⟨[1], [], [], none, [1], some false⟩,
  ⟨[1], [1], [], none, [1], some false⟩,
  ⟨[1, 2, 3], [2, 3], [2, 3], some 2, [1], some true⟩,
  ⟨[1, 2, 3], [1, 2, 3], [3], some 3, [1, 2], some true⟩,
  ⟨[1, 2, 3], [1, 2, 3], [2, 3], some 2, [1], some true⟩,
  ⟨[1, 2, 3], [1, 2], [], none, [1, 2, 3], some false⟩,
  ⟨[1, 1, 2], [2], [2], some 2, [1, 1], some true⟩,
  ⟨[3, 2, 1], [1, 2, 3], [1, 2, 3], some 3, [], some true⟩,
  ⟨[1, 2], [2], [1, 2], some 2, [1], some true⟩
]

/-- Every row of the shared table is what the model computes — decided by the kernel, no axiom. -/
theorem the_shared_table_is_what_the_model_computes : table.all holds = true := by decide

end Failover

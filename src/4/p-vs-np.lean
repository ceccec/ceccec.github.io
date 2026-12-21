/-
  P vs NP — COMPLEMENTATION IS AN INVOLUTION ON CLASSES OF LANGUAGES, AND WHICH CLASSES IT FIXES IS THE QUESTION.

  A language here decides the two words of length one, so it is a 2-bit mask — four languages, one hexbit — and its
  complement flips both answers. A class is a set of languages, a 4-bit mask — sixteen classes, ONE HEX CLUSTER. σ(C) =
  co-C = {L | complement L ∈ C} satisfies σ² = id, and σ fixes C exactly when C is closed under complement; the kernel
  decides each law at every class of the cluster, so no class is left out. (Arora–Barak, Computational Complexity,
  §2.6; Cook, the official Clay problem description: coNP is "the set of complements of NP languages".)

  The textbook facts this model carries, and the one it cannot: P and PSPACE are defined by deterministic machines,
  and a deterministic decider's answer can be flipped, so both are closed under complement and σ fixes them (for
  PSPACE that is determinism, not Immerman–Szelepcsényi, which proves NL = coNL). Whether σ fixes NP is NP =? coNP,
  open — and so is P =? NP. A class here is ANY set of languages: the model does not define NP by machines, so
  it neither decides NP =? coNP nor P =? NP. (An earlier version named the classes as four constructors of an
  inductive type; distinct constructors are provably unequal, so that model proved P ≠ NP by `decide` — it could not
  state the question. It is replaced.)

  What IS proved, for every pair of classes of the cluster: if P is closed under complement and P = NP, then NP = coNP — the easy
  direction (Arora–Barak §2.6.1), whose contrapositive is: NP ≠ coNP implies P ≠ NP.
-/

-- The hex clusters are lists the kernel walks member by member; the walk is deeper than the default limit.
set_option maxRecDepth 100000

namespace Formal.PvsNP

/-- A language: its answers on the two words of length one, a 2-bit mask — the four languages 0…3. -/
abbrev Lang := Nat
def langs : List Lang := List.range 4

/-- A class: a set of languages, a 4-bit mask — the sixteen classes 0…15, one hex cluster. -/
abbrev Class := Nat
def classes : List Class := List.range 16

/-- The complement language flips both answers. -/
def compl (L : Lang) : Lang := 3 - L

/-- Membership of a language in a class. -/
def mem (C : Class) (L : Lang) : Bool := C / 2 ^ L % 2 == 1

/-- σ(C) = co-C: the class of complements of members of C. -/
def σ (C : Class) : Class := langs.foldl (fun acc L => if mem C (compl L) then acc + 2 ^ L else acc) 0

/-- A class is closed under complement when every member's complement is a member. -/
def closed (C : Class) : Bool := langs.all (fun L => !mem C L || mem C (compl L))

/-- Complementing a language twice returns it — every language. -/
theorem compl_compl : langs.all (fun L => compl (compl L) == L) = true := by decide

/-- σ² = id on every class of the hex cluster. -/
theorem sigma_is_an_involution : classes.all (fun C => σ (σ C) == C) = true := by decide

/-- σ FIXES EXACTLY THE CLASSES CLOSED UNDER COMPLEMENT — the fixed set the question is about — at every class. -/
theorem fixed_points_are_the_closed_classes : classes.all (fun C => (σ C == C) == closed C) = true := by decide

/-- coNP is σ(NP) by definition, and σ sends coNP back to NP — complements by definition, swapped by σ² = id. -/
theorem np_and_conp_are_swapped :
    classes.all (fun NP => langs.all (fun L => mem (σ NP) L == mem NP (compl L)) && σ (σ NP) == NP) = true := by decide

/-- THE EASY DIRECTION, FOR EVERY PAIR OF CLASSES OF THE CLUSTER: if P is closed under complement (σ P = P) and P = NP,
    then NP is closed under complement, i.e. NP = coNP. Its contrapositive is NP ≠ coNP ⇒ P ≠ NP. Nothing here decides
    whether P = NP or NP = coNP. -/
theorem if_p_equals_np_then_np_is_fixed :
    classes.all (fun P => classes.all (fun NP => !(σ P == P && P == NP) || σ NP == NP)) = true := by decide

/-- A class whose every member's complement is again a member is fixed by σ — the property P and PSPACE have because a
    deterministic decider's answer can be flipped (Arora–Barak §2.6; Sipser §7). The model takes the closure as the
    hypothesis; it does not define P by machines. -/
theorem closed_classes_are_fixed : classes.all (fun C => !closed C || σ C == C) = true := by decide

end Formal.PvsNP

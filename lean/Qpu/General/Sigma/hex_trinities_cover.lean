
/-- The sixteen hex symbols fill the three trinities 6, 5 and 5 by their vortex seed, as `hexTrinity` reads a digit (0 stays 0,
    every other digit reduces by 9, a multiple of 9 seeding 9), and together they cover all sixteen, the range having sixteen
    members by `Finset.card_range`: the lanes the runner fetches a request in, one for each trinity of each host, chosen by the
    trinity of the first hex digit of the request's address. The proof uses, from Mathlib and Lean: `Finset.card_range`,
    `of_decide_eq_true`, `Nat.instLawfulBEq`. -/
theorem hex_trinities_cover :
    ((Finset.range 16).filter fun d => (if d = 0 then 0 else if d % 9 = 0 then 9 else d % 9) % 3 = 0).card = 6 ∧
    ((Finset.range 16).filter fun d => (if d = 0 then 0 else if d % 9 = 0 then 9 else d % 9) ∈ [7, 4, 1]).card = 5 ∧
    ((Finset.range 16).filter fun d => (if d = 0 then 0 else if d % 9 = 0 then 9 else d % 9) ∈ [2, 5, 8]).card = 5 ∧
    (Finset.range 16).card = 6 + 5 + 5 :=
  ⟨by decide, by decide, by decide, Finset.card_range 16⟩

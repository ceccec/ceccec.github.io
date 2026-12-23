import Qpu.Information.Qubit.rows

namespace CirqBridge

/-- The README writer puts a currency row right after every coin row, in a table that held no currency row before: it writes as many
currency rows as coin rows, which is what the register's ISO 4217 row counts. From Mathlib's `List.count_eq_one_of_mem` and
`zero_add`. -/
theorem currency_beside_every_coin (rows : List String) (h : "currency" ∉ rows) :
    (rows.flatMap fun r => if r = "coin" then [r, "currency"] else [r]).count "currency" =
      (rows.flatMap fun r => if r = "coin" then [r, "currency"] else [r]).count "coin" := by
  induction rows with
  | nil => simp
  | cons r rows ih =>
    have hr : r ≠ "currency" := fun e => h (e ▸ List.mem_cons_self ..)
    have hrows : "currency" ∉ rows := fun m => h (List.mem_cons_of_mem _ m)
    simp only [List.flatMap_cons, List.count_append]
    rw [ih hrows]
    split_ifs with hc
    · subst hc; simp
    · simp [hr, hc]

end CirqBridge

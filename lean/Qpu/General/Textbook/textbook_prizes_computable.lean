import Qpu.General.Sha3.w

/-- only a winnable basis counts: with truncated subtraction (ℕ among its models), when purse, fund, per-problem, invested and non-monetary make the total, the total less the invested and the non-monetary is the winnable. From Mathlib's `tsub_tsub`, `add_assoc` and `add_tsub_cancel_right` (examples: compete-prizes) -/
theorem textbook_prizes_computable {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α]
    [AddLeftReflectLE α] (purse fund perproblem invested none total winnable : α)
    (h : purse + fund + perproblem + invested + none = total) (w : winnable = purse + fund + perproblem) :
    total - invested - none = winnable := by
  rw [← h, w, tsub_tsub, add_assoc (purse + fund + perproblem), add_tsub_cancel_right]

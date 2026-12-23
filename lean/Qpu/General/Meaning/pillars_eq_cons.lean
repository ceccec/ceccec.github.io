
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem pillars_eq_cons : Nist.pillars = List.cons (Nist.pillars.headD default) Nist.pillars.tail := rfl

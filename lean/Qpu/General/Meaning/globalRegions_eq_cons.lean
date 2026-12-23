
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem globalRegions_eq_cons : Nist.globalRegions = List.cons (Nist.globalRegions.headD default) Nist.globalRegions.tail := rfl

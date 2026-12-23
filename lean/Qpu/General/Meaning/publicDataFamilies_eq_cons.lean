
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem publicDataFamilies_eq_cons : Nist.publicDataFamilies = List.cons (Nist.publicDataFamilies.headD default) Nist.publicDataFamilies.tail := rfl

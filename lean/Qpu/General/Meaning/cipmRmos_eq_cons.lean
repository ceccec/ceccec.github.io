
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem cipmRmos_eq_cons : Nist.cipmRmos = List.cons (Nist.cipmRmos.headD default) Nist.cipmRmos.tail := rfl

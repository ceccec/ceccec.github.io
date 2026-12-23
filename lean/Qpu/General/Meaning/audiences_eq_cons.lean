
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem audiences_eq_cons : Nist.audiences = List.cons (Nist.audiences.headD default) Nist.audiences.tail := rfl

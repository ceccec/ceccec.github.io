
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem laboratories_eq_cons : Nist.laboratories = List.cons (Nist.laboratories.headD default) Nist.laboratories.tail := rfl

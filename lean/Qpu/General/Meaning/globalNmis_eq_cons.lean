
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem globalNmis_eq_cons : Nist.globalNmis = List.cons (Nist.globalNmis.headD default) Nist.globalNmis.tail := rfl

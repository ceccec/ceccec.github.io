
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem registries_eq_cons : Nist.registries = List.cons (Nist.registries.headD default) Nist.registries.tail := rfl

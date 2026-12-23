
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem uuidnaMirrors_eq_cons : Nist.uuidnaMirrors = List.cons (Nist.uuidnaMirrors.headD default) Nist.uuidnaMirrors.tail := rfl

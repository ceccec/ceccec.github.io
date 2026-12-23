
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem educationPrograms_eq_cons : Nist.educationPrograms = List.cons (Nist.educationPrograms.headD default) Nist.educationPrograms.tail := rfl

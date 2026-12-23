
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem majorPrograms_eq_cons : Nist.majorPrograms = List.cons (Nist.majorPrograms.headD default) Nist.majorPrograms.tail := rfl

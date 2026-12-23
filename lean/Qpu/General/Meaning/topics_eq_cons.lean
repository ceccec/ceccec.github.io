
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem topics_eq_cons : Nist.topics = List.cons (Nist.topics.headD default) Nist.topics.tail := rfl

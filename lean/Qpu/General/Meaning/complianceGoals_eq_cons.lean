
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem complianceGoals_eq_cons : Nist.complianceGoals = List.cons (Nist.complianceGoals.headD default) Nist.complianceGoals.tail := rfl

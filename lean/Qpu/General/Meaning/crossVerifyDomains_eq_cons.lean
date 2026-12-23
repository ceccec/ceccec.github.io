
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem crossVerifyDomains_eq_cons : Nist.crossVerifyDomains = List.cons (Nist.crossVerifyDomains.headD default) Nist.crossVerifyDomains.tail := rfl

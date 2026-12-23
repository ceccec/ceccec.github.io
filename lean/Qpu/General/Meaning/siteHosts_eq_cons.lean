
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`. -/
theorem siteHosts_eq_cons : Nist.siteHosts = List.cons (Nist.siteHosts.headD default) Nist.siteHosts.tail := rfl

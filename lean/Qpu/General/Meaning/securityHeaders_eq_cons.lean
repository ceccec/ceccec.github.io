
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem securityHeaders_eq_cons : Config.securityHeaders = List.cons (Config.securityHeaders.headD default) Config.securityHeaders.tail := rfl

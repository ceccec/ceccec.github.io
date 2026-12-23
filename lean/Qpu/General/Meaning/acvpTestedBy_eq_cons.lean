
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem acvpTestedBy_eq_cons : Config.acvpTestedBy = List.cons (Config.acvpTestedBy.headD default) Config.acvpTestedBy.tail := rfl

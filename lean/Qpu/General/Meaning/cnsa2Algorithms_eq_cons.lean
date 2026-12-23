
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem cnsa2Algorithms_eq_cons : Config.cnsa2Algorithms = List.cons (Config.cnsa2Algorithms.headD default) Config.cnsa2Algorithms.tail := rfl

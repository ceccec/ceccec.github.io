
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem payloadUiPossibilities_eq_cons : Config.payloadUiPossibilities = List.cons (Config.payloadUiPossibilities.headD default) Config.payloadUiPossibilities.tail := rfl


/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentSpawnTools_eq_cons : Config.agentSpawnTools = List.cons (Config.agentSpawnTools.headD default) Config.agentSpawnTools.tail := rfl

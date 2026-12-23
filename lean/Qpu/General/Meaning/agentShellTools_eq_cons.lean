
/-- The list whose first element is `head`, where `tail` is the rest of the list.
Usually written `head :: tail`.


Conventions for notations in identifiers:

 * The recommended spelling of `::` in identifiers is `cons`.

 * The recommended spelling of `[a]` in identifiers is `singleton`.-/
theorem agentShellTools_eq_cons : Config.agentShellTools = List.cons (Config.agentShellTools.headD default) Config.agentShellTools.tail := rfl

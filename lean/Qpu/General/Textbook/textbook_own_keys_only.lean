
/-- a word is found in a table only among the table's own keys: a lookup that hits names a key of the table. From Mathlib's `Finmap.lookup_isSome` (examples: match-builtin-words, chat-builtin-words, translate-builtin-words, chat-cirq-constructors) -/
theorem textbook_own_keys_only {α : Type} {β : α → Type} [DecidableEq α] (table : Finmap β) (word : α) (v : β word)
  (h : table.lookup word = some v) : word ∈ table := Finmap.lookup_isSome.mp (by rw [h]; rfl)

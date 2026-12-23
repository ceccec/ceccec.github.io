import Qpu.General.Sha3.b

/-- retrieval by content address: when the address embeds the content injectively, two documents share an address exactly when they are the same document, so the address read by key names one document and no scan is needed. From Mathlib's `Function.Embedding.apply_eq_iff_eq` (examples: raid-binding0-mirror) -/
theorem textbook_address_retrieval {α β : Type} (f : α ↪ β) (a b : α) : f a = f b ↔ a = b := f.apply_eq_iff_eq a b

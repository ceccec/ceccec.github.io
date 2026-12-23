
/-- the records read on a page are among all the records, so the page holds at most the total. From Mathlib's `Finset.card_le_card` (examples: attest-read) -/
theorem textbook_total_at_least_page {α : Type*} (page all : Finset α) (h : page ⊆ all) : page.card ≤ all.card := Finset.card_le_card h

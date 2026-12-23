
/-- the open news APIs and the keyed ones, disjoint, together number the two counts, |A ∪ B| = |A| + |B|. From Mathlib's `Finset.card_union_of_disjoint` (examples: compete-news-plan) -/
theorem textbook_news_adapters {α : Type*} [DecidableEq α] (A B : Finset α) (h : Disjoint A B) :
    (A ∪ B).card = A.card + B.card :=
  Finset.card_union_of_disjoint h

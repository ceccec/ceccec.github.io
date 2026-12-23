import Qpu.General.Textbook.textbook_news_adapters

/-- textbook_news_adapters reflected by its shape (examples: compete-news-plan) -/
@[reflection] theorem textbook_news_adapters_reflected {α : Type*} [DecidableEq α] (A B : Finset α) (h : Disjoint A B) : (A.card + B.card) = ((A ∪ B).card) := Eq.symm (textbook_news_adapters A B h)

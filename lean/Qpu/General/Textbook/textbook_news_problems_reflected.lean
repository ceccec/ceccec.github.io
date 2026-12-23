import Qpu.General.Movie.served
import Qpu.General.Textbook.textbook_news_problems

/-- textbook_news_problems reflected by its shape (examples: match-news) -/
@[reflection] theorem textbook_news_problems_reflected (served impossible unknown total : ℕ) (h : served + impossible + unknown = total) : (served) = (total - impossible - unknown) := Eq.symm (textbook_news_problems served impossible unknown total h)

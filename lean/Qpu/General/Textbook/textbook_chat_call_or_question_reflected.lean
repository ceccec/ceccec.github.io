import Qpu.General.Movie.served
import Qpu.General.Textbook.textbook_chat_call_or_question

/-- textbook_chat_call_or_question reflected by its shape (examples: chat-question, chat-choice, chat-routes, chat-not-object, imagine-integer-llm, chat-account, chat-thousand, textbook-chat-plan, textbook-chat-coverage) -/
@[reflection] theorem textbook_chat_call_or_question_reflected (served : Bool) (options : ℕ) (h : served = false → 0 < options) : (0 < options) ∨ (served = true) := Or.symm (textbook_chat_call_or_question served options h)

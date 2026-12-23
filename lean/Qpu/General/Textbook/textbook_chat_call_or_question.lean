import Qpu.General.Movie.served

/-- every chat turn is a door call or a question with at least one option: a Boolean is false or true, and a turn not served carries options. From Mathlib's `Bool.dichotomy` (examples: chat-question, chat-choice, chat-routes, chat-not-object, imagine-integer-llm, chat-account, chat-thousand, textbook-chat-plan, textbook-chat-coverage) -/
theorem textbook_chat_call_or_question (served : Bool) (options : ℕ) (h : served = false → 0 < options) : served = true ∨ 0 < options :=
  (Bool.dichotomy served).elim (fun hf => Or.inr (h hf)) Or.inl

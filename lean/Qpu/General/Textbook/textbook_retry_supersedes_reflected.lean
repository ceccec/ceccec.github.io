import Qpu.General.Textbook.textbook_retry_supersedes

/-- textbook_retry_supersedes reflected by its shape, equality (examples: repository-retry-supersedes) -/
@[reflection] theorem textbook_retry_supersedes_reflected (attempts : List Bool) (last : Bool) : (some last) = ((attempts ++ [last]).getLast?) := Eq.symm (textbook_retry_supersedes attempts last)

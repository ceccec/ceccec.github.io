import Qpu.General.Textbook.textbook_webhook_tolerance

/-- textbook_webhook_tolerance reflected by its shape (examples: stripe-webhook) -/
@[reflection] theorem textbook_webhook_tolerance_reflected {α : Type*} [Preorder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] (signed checked tol : α) : (checked ≤ signed + tol) ↔ (checked - signed ≤ tol) := Iff.symm (textbook_webhook_tolerance signed checked tol)

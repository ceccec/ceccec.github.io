
/-- no two lead statuses read as the same schema.org ActionStatusType member: a map that a second map undoes is injective. From Core `Function.LeftInverse.injective` (examples: leads-actions) -/
theorem textbook_lead_action_status {α β : Type*} (member : α → β) (status : β → α) (h : Function.LeftInverse status member) :
    Function.Injective member := h.injective

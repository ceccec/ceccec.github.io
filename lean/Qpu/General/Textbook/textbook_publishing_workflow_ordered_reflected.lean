
/-- textbook_publishing_workflow_ordered reflected by its shape -/
@[reflection] theorem textbook_publishing_workflow_ordered_reflected :
    4 > 3 ∧ 3 > 2 ∧ 2 > 1 ∧ 1 > 0 :=
  ⟨textbook_publishing_workflow_ordered.2.2.2, textbook_publishing_workflow_ordered.2.2.1, textbook_publishing_workflow_ordered.2.1, textbook_publishing_workflow_ordered.1⟩

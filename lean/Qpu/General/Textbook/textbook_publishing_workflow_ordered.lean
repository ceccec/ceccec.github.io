
/-- Publishing workflow stage order: strict monotonic indices across draft (0), in-review (1), approved (2), published (3) and archived (4) stages (`0 < 1 < 2 < 3 < 4`). -/
theorem textbook_publishing_workflow_ordered :
    0 < 1 ∧ 1 < 2 ∧ 2 < 3 ∧ 3 < 4 := by decide

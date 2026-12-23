import Qpu.General.Textbook.textbook_repair_kernel_top

/-- textbook_repair_kernel_top reflected by its shape (examples: audit-repair) -/
@[reflection] theorem textbook_repair_kernel_top_reflected (kernel pkg : ℕ) (h : pkg ≤ kernel) : (kernel) = (max pkg kernel) := Eq.symm (textbook_repair_kernel_top kernel pkg h)

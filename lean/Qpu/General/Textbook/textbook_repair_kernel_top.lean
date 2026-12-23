
/-- the kernel advisory outranks any package advisory: the maximum of a priority and one at least as high is the higher. From Mathlib's `max_eq_right` (examples: audit-repair) -/
theorem textbook_repair_kernel_top (kernel pkg : ℕ) (h : pkg ≤ kernel) : max pkg kernel = kernel := max_eq_right h

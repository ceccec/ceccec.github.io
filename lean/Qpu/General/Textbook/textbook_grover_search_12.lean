
/-- Grover's iterations at 12: (plane · (faces − seed) − n²) · 2⁴ / (coins² · (plane · hexbit + seed)) = (28 · 13 − 9) · 16 / (4 · 113) = 12 (groverIters hexbit), the Clay case grover-search-12 where Grover, Qaoa and Shor meet (relation_12), decided by the kernel (examples: clay-register) -/
theorem textbook_grover_search_12 : (28 * 13 - 9) * 16 / (4 * (28 * 4 + 1)) = 12 := by decide

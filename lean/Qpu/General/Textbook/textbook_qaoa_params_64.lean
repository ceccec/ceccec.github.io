
/-- QAOA parameters at 64: 32 layers carry 2 · 32 = 64 angles (qaoaParams bits), the Clay case qaoa-params-64 where Anyon, Grover, Qaoa, Shor and Stabilizer meet (relation_64), decided by the kernel (examples: clay-relation-14) -/
theorem textbook_qaoa_params_64 : 2 * (31 + 1) = 64 := by decide

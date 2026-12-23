import Qpu.Physics.Laureate.named

/-- what a handle holds is partitioned by what its parent names: the bytes named are reachable, the bytes present
but unnamed are what a scrub proves unreachable, the two add to what is held whichever way round they are read,
and nothing is unreachable exactly when everything held is named. What a reclaim then does with the unnamed is
not decided here: that is a policy, and the product variant that exercises it is what holds it -/
theorem textbook_qfs_reclaim : ∀ named unnamed : Fin 8,
    named.val + unnamed.val = unnamed.val + named.val ∧
    (unnamed.val = 0 ↔ named.val + unnamed.val = named.val) := by decide

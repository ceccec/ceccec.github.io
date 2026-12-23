
/-- an action whose budget exceeds the request leaves a positive remainder, budget − request > 0, for the queue to run it in. From Mathlib's `tsub_pos_of_lt`, through the instances `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-machine-next-long) -/
theorem textbook_long_action_queued (budget request : Nat) (h : request < budget) : 0 < budget - request := tsub_pos_of_lt h


namespace Nist

/-- NIST SP 800-208 write-ahead NV counter guard before any one-time index `current` may sign. -/
def fips140_3NvCounterCanSign (current highWater maxLeaves : Nat) : Bool :=
  decide (highWater ≤ current ∧ current < maxLeaves)


end Nist

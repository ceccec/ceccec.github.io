
namespace CloudflareCost

/-- What a dimension bills: the usage over its included allotment, nothing under it. -/
def billable (used included : Nat) : Nat := used - included


end CloudflareCost

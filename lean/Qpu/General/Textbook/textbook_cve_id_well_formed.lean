import Qpu.Physics.PhysicalConstant.digits

/-- a CVE id is nine fixed characters (CVE-, a year of four digits, a dash) and a sequence of four digits or more, so it has thirteen characters at least. From Mathlib's `add_le_add_right`, through the instances `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: none yet) -/
theorem textbook_cve_id_well_formed (digits : ℕ) (h : 4 ≤ digits) : 9 + 4 ≤ 9 + digits := add_le_add_right h 9

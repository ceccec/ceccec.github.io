import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.l

/-- sitemapLeads: of u urls, the v refused or covered (c + l of them) and the u − v leads of their own sum to the urls handed over. From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: leads-sitemap) -/
theorem textbook_sitemap_leads (u v c l : ℕ) (h : v ≤ u) (k : c + l = v) : c + l + (u - v) = u := by
  rw [k, add_tsub_cancel_of_le h]

import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.l
import Qpu.General.Textbook.textbook_sitemap_leads

/-- textbook_sitemap_leads reflected by its shape (examples: leads-sitemap) -/
@[reflection] theorem textbook_sitemap_leads_reflected (u v c l : ℕ) (h : v ≤ u) (k : c + l = v) : (u) = (c + l + (u - v)) := Eq.symm (textbook_sitemap_leads u v c l h k)

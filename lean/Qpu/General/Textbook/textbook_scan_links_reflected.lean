import Qpu.General.Sha3.l
import Qpu.General.Textbook.textbook_scan_links

/-- textbook_scan_links reflected by its shape (examples: verify-scan, verify-scan-one-frame) -/
@[reflection] theorem textbook_scan_links_reflected {α : Type} (l : List α) : (l.length - 1) = ((l.zip l.tail).length) := Eq.symm (textbook_scan_links l)

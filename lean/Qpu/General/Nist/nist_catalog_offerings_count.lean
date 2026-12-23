
namespace Nist

/-- Total NIST complete-catalog offerings (7 pillars + 27 topics + 7 education + 10 NIST domains = 51). -/
theorem nist_catalog_offerings_count :
    pillars.length + topics.length + educationPrograms.length + 10 = 51 := by decide

end Nist

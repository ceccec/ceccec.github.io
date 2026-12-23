
namespace Laureate

theorem elsewhere_unnamed : elsewhere.all (fun name => !named.contains name) = true ∧
    elsewhere.length = 13 := by decide +kernel

end Laureate
/-- info: 'Laureate.elsewhere_unnamed' does not depend on any axioms -/
#guard_msgs in #print axioms Laureate.elsewhere_unnamed

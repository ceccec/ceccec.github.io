
namespace CnsaStress

/-- The table covers every ported product, and the gap it shows is counted rather than claimed away:
sixteen close on the octant exactly, four leave a remainder. -/
theorem the_stress_table_counts_its_own_gap :
    lengths.length = 20
      ∧ (lengths.filter (fun v => v % _root_.octantShards == 0)).length = 16
      ∧ (lengths.filter (fun v => v % _root_.octantShards != 0)).length = 4 := by decide +kernel

end CnsaStress

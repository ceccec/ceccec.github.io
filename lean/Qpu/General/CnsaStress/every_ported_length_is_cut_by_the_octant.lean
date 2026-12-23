
namespace CnsaStress

/-- Every length cut by the octant, remainder and all. -/
theorem every_ported_length_is_cut_by_the_octant :
    lengths.map (fun v => v % _root_.octantShards) =
      [0, 0, 0, 3, 0, 4, 0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0] := by decide +kernel

end CnsaStress

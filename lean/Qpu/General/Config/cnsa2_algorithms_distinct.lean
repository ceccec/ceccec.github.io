
namespace Config

/-- No algorithm of the CNSA 2.0 suite is listed twice: by `List.nodup_iff_pairwise_ne`, a list has no duplicates when
    every two of its entries, taken in order, differ. -/
theorem cnsa2_algorithms_distinct : cnsa2Algorithms.Nodup :=
  List.nodup_iff_pairwise_ne.mpr (by decide)

end Config

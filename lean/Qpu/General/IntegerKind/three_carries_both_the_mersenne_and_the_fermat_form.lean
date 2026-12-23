import Qpu.General.IntegerKind.isFermat
import Qpu.General.IntegerKind.isMersenne
import Qpu.General.IntegerKind.mersenneAt
import Qpu.General.Lattice.coins

/-- The overlap, stated: three carries both forms at once, so the order of preference is part of the answer. -/
theorem three_carries_both_the_mersenne_and_the_fermat_form :
    isMersenne (mersenneAt coins) = true ∧ isFermat (mersenneAt coins) = true ∧ mersenneAt coins = 3 := by decide +kernel

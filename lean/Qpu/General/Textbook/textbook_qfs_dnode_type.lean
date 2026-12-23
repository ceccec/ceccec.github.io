
/-- the dnode type field is one byte, as the published on-disk format gives it: the type an object declares is its
place in the object table counted from one, so no type is ever zero and zero is left to mean an object that
declares none at all, and every place that byte can count is a place that byte still holds -/
theorem textbook_qfs_dnode_type :
    2 ^ 8 = 256 ∧ ∀ place : Fin 255, place.val + 1 ≠ 0 ∧ place.val + 1 < 2 ^ 8 := by decide +kernel

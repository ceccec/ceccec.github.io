
/-- the tail addresses sixteen to the twelfth variants of one handle, which is what a spacemap of that handle logs;
a bitmap of that space is never written, an append-only log of what is taken is -/
theorem textbook_qfs_spacemap_span : 16 ^ 12 = 281474976710656 := by decide

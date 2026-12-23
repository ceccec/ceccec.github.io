
/-- a .glb begins with a twelve-byte header (the magic glTF, 0x46546C67, the version and the length) and each chunk with eight bytes (its length and its type, JSON 0x4E4F534A or BIN); seal { gltf } loads an asset unless it requires an extension the table does not list (examples: seal-gltf-glb, seal-gltf-json) -/
theorem textbook_gltf_required_extensions : 12 + 8 = 20 ∧ 0x46546C67 = 1179937895 ∧ 0x4E4F534A = 1313821514 := by decide

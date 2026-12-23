import Qpu.General.Textbook.textbook_gltf_required_extensions

/-- textbook_gltf_required_extensions reflected by its shape, conjunction (examples: seal-gltf-glb, seal-gltf-json) -/
@[reflection] theorem textbook_gltf_required_extensions_reflected (σ : Nat) : (σ - (20) = σ - (12 + 8)) ∧ (σ - (1179937895) = σ - (0x46546C67)) ∧ (σ - (1313821514) = σ - (0x4E4F534A)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_gltf_required_extensions).1), congrArg (σ - ·) (Eq.symm (textbook_gltf_required_extensions).2.1), congrArg (σ - ·) (Eq.symm (textbook_gltf_required_extensions).2.2)⟩


/-- textbook_cad_cuboctahedron_euler reflected by its shape -/
@[reflection] theorem textbook_cad_cuboctahedron_euler_reflected :
    24 + 2 = 12 + 14 ∧ 28 = 2 * 14 :=
  ⟨textbook_cad_cuboctahedron_euler.1.symm, textbook_cad_cuboctahedron_euler.2.symm⟩

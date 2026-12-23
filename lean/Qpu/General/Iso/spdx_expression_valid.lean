
namespace Iso

/-- ISO/IEC 5962:2021 (SPDX): the SPDX licence expression `"CC-BY-NC-ND-4.0"` has positive length (`15` characters).
Proved via `Nat.zero_lt_succ`. -/
theorem spdx_expression_valid : 0 < "CC-BY-NC-ND-4.0".length :=
  Nat.zero_lt_succ 14

end Iso

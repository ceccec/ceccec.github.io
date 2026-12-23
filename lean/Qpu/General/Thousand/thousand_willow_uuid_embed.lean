
namespace Thousand

/-- Google Quantum AI Willow (`105` qubits) embeds inside the `122`-qubit UUID capacity, which embeds inside
    the `1000`-bit cyclotomic product space covered by `63` 16-bit Pravets limbs. -/
theorem thousand_willow_uuid_embed :
    105 < 122 ∧ 122 < 1000 ∧ (1000 + 15) / 16 = 63 := by decide +kernel

end Thousand

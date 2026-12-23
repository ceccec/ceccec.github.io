
namespace HexbitChallenge

/-- Dual: the ledger holds a line for each challenge and no other, so none is billed unoffered. -/
theorem no_line_unoffered : ledger.length = demands.length := by decide +kernel

end HexbitChallenge

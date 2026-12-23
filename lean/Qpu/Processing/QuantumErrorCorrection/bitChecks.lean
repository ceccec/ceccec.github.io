
namespace QuantumErrorCorrection

/-- Shor's code: the two Z checks inside each block of three, and the two X checks between blocks -/
def bitChecks : List (List Nat) := [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8]]

end QuantumErrorCorrection

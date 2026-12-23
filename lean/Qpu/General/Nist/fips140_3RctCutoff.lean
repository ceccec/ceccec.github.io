
namespace Nist

/-- NIST SP 800-90B §4.4.1 Repetition Count Test cutoff `1 + ceil(alphaNegLog2 / H)`. -/
def fips140_3RctCutoff (minEntropyBits alphaNegLog2 : Nat) : Nat :=
  1 + (alphaNegLog2 + minEntropyBits - 1) / minEntropyBits


end Nist

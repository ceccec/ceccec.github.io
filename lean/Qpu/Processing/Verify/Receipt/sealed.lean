
namespace Qpu.Verify.Receipt

/-- Cost of a sealed workflow over `runs` runs. -/
def sealed (runs address answer : Nat) : Nat := runs * address + answer


end Qpu.Verify.Receipt

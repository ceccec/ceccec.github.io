
namespace Octave

/-- A frequency read in terahertz, rounded to the nearest. -/
def terahertz (f : Nat) : Nat := (f + 5 * 10 ^ 11) / 10 ^ 12

end Octave

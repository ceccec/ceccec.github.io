
namespace Vocabulary

/-- One Hadamard gate acting on weights alone, as it does when the phase between the amplitudes is lost. -/
def mixes (p : Int × Int) : Int × Int := (p.1 + p.2, p.1 + p.2)



end Vocabulary

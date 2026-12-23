import Qpu.Application.Shor.totient
import Qpu.General.Combinatorics.triangular
import Qpu.General.Lattice.vertices
import Qpu.Processing.Qft.qftGates

/-- Combinatorics, Qft, Crypto meet at 36: the thousand-bit integer 2^999+1 has a cyclotomic factor Φ₇₄ of degree φ(74) = totient 74 = 36, the register's triangular vertices = qftGates vertices. Crypto's cyclotomic degree bridges to Combinatorics and Qft, scale-free. -/
theorem relation_36 : triangular vertices = qftGates vertices ∧ triangular vertices = totient 74 := ⟨rfl, rfl⟩

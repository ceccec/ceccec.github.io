
namespace PrimeCurve

/-- Fermat to the base two is a probable-prime test and not a primality proof, and the kernel decides the
counterexample here: 341 passes it and factors as 11 * 31. So `primes_fermat` establishes that the four
NIST field primes are base-2 probable primes and nothing stronger. A certificate authority issuing on
these curves rests on that test, which is the gap: what is missing is a Pocklington certificate for
`p224`, `p256` and `p384` and a Lucas-Lehmer chain for `p521`, and neither is in this tree. The name
reports that rather than the reader having to find it. -/
theorem fermat_base_two_is_not_primality :
    Koblitz.fermat2 341 = true ∧ 341 = 11 * 31 := by decide +kernel

end PrimeCurve

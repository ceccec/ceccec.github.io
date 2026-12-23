
/-- the witness gates the decode: for primes p ≤ q, a centre a and gap b with (a − b)(a + b) = p · q and 1 < a − b have a − b = p and a + b = q, so only the true witness decodes and every other candidate decodes nothing. From Witness.witness_unique (examples: algorithm-impossible-decode-small, algorithm-impossible-decode-wrong-witness) -/
theorem textbook_witness_gates_decode : type_of% @Witness.witness_unique := @Witness.witness_unique

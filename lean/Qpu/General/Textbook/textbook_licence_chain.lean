
/-- a licence chain: the parties in it and the links between them. The links and the one root are the chain again, and the chain less its links is that one root, so counting from the root neither loses a party nor doubles one — which is links = parties − 1, the count the assignment chain itself makes. Decided in the kernel, not borrowed from an identity over another domain (examples: match-url-fallback) -/
theorem textbook_licence_chain : ∀ parties < 64, 0 < parties →
    (parties - 1) + 1 = parties ∧ parties - (parties - 1) = 1 := by decide

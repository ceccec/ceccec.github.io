import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.l

namespace Qpu.CausalInference

structure Study where
  units : List Nat
  treat : Nat → Bool
  cov : Nat → Nat
  y : Nat → Nat
  ymax : Nat





def Study.bounded (s : Study) : Prop := ∀ u ∈ s.units, s.y u ≤ s.ymax





def Study.control (s : Study) : List Nat := s.units.filter (fun u => !s.treat u)





def Study.controlIn (s : Study) (k : Nat) : List Nat := (s.stratum k).filter (fun u => !s.treat u)





/-- Overlap: every occupied stratum holds both a treated and a control unit. -/
def Study.overlap (s : Study) : Prop :=
  ∀ u ∈ s.units, s.treatedIn (s.cov u) ≠ [] ∧ s.controlIn (s.cov u) ≠ []





/-- Sharp regression discontinuity: treatment is assigned by a threshold on the covariate. -/
def Study.sharpRd (s : Study) (c : Nat) : Prop := ∀ u ∈ s.units, s.treat u = decide (c ≤ s.cov u)

















def Study.stratum (s : Study) (k : Nat) : List Nat := s.units.filter (fun u => s.cov u == k)





def Study.sumY (s : Study) (l : List Nat) : Nat := (l.map s.y).sum





def Study.treated (s : Study) : List Nat := s.units.filter s.treat





def Study.treatedIn (s : Study) (k : Nat) : List Nat := (s.stratum k).filter s.treat


end Qpu.CausalInference

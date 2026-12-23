import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_prizes_computable

/-- textbook_prizes_computable reflected by its shape (examples: compete-prizes) -/
@[reflection] theorem textbook_prizes_computable_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (purse fund perproblem invested none total winnable : α) (h : purse + fund + perproblem + invested + none = total) (w : winnable = purse + fund + perproblem) : (winnable) = (total - invested - none) := Eq.symm (textbook_prizes_computable purse fund perproblem invested none total winnable h w)

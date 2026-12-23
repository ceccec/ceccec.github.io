

def rot1 : List Nat → List Nat
  | [] => []
  | x :: xs => xs ++ [x]

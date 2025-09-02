function balikArray<T>(arr: T[]): T[] {
  return arr.reverse();
}

// Uji dengan berbagai tipe
console.log(balikArray<number>([1, 2, 3, 4])); 
// [4, 3, 2, 1]

console.log(balikArray<string>(["a", "b", "c"])); 
// ["c", "b", "a"]

console.log(balikArray<boolean>([true, false, true])); 
// [true, false, true] (dibalik tetap sama karena simetris 😀)

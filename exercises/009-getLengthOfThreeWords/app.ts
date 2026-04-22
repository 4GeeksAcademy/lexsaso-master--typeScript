function getLengthOfThreeWords(word1: string, word2: string, word3: string): number {
  // your code here
  let lenth1 = word1.length;
  let length2 = word2.length;
  let length3 = word3.length;
  let sumOflengths = lenth1 + length2 + length3;
  return sumOflengths;
}

export default getLengthOfThreeWords;
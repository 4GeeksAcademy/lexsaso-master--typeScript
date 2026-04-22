function isOldEnoughToVote(age: number): boolean {
  if (age >= 18) return true;
   else return false;
}

export default isOldEnoughToVote;

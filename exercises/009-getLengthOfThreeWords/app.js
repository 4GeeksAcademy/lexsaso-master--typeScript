"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getLengthOfThreeWords(word1, word2, word3) {
    // your code here
    let lenth1 = word1.length;
    let length2 = word2.length;
    let length3 = word3.length;
    let sumOflengths = lenth1 + length2 + length3;
    return sumOflengths;
}
exports.default = getLengthOfThreeWords;

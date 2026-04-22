"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isOldEnoughToVote(age) {
    if (age >= 18)
        return true;
    else
        return false;
}
exports.default = isOldEnoughToVote;

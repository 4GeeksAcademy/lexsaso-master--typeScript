"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function computeAverageOfNumbers(nums, arg2, arg3) {
    if (nums.length === 0)
        return 0;
    let suma = 0;
    for (let i = 0; i < nums.length; i++) {
        suma += nums[i];
    }
    return suma / nums.length;
}

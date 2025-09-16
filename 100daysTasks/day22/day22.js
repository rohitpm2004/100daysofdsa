// function longestProductiveStreak(days, k) {
//   let left = 0;
//   let zeroCount = 0;
//   let maxLen = 0;

//   for (let right = 0; right < days.length; right++) {
//     if (days[right] === 0) zeroCount++;

//     while (zeroCount > k) {
//       if (days[left] === 0) zeroCount--;
//       left++;
//     }

//     maxLen = Math.max(maxLen, right - left);
//   }

//   return{ maxLen,
//     left,zeroCount
//   }
// }


// const days = [1, 0, 1,0, 1, 0 ,0, 1, , 0];
// const k = 2;
// console.log(longestProductiveStreak(days, k));



// const days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
// const k = 2;


// function longestProductiveStreakDebug(days, k) {
//   let left = 0, zeroCount = 0, maxLen = 0;

//   for (let right = 0; right < days.length; right++) {
//     if (days[right] === 0) zeroCount++;
//     console.log(`[EXPAND] right=${right}, val=${days[right]}, zeroCount=${zeroCount}`);

//     while (zeroCount > k) {
//       console.log(`  [SHRINK] left=${left}, val=${days[left]} -> moving right`);
//       if (days[left] === 0) zeroCount--;
//       left++;
//     }

//     const len = right - left + 1;
//     if (len > maxLen) {
//       maxLen = len;
//       console.log(`  [UPDATE] New maxLen=${maxLen} with window [${left}..${right}]`);
//     }
//   }

//   console.log(`FINAL maxLen=${maxLen}`);
//   return maxLen;
// }
// function longestProductiveStreakDebug(days, k) {
//   let left = 0, zeroCount = 0, maxLen = 0;

//   for (let right = 0; right < days.length; right++) {
//     if (days[right] === 0) zeroCount++;
//     console.log(`[EXPAND] right=${right}, val=${days[right]}, zeroCount=${zeroCount}`);

//     while (zeroCount > k) {
//       console.log(`  [SHRINK] left=${left}, val=${days[left]} -> moving right`);
//       if (days[left] === 0) zeroCount--;
//       left++;
//     }

//     const len = right - left + 1;
//     if (len > maxLen) {
//       maxLen = len;
//       console.log(`  [UPDATE] New maxLen=${maxLen} with window [${left}..${right}]`);
//     }
//   }

//   console.log(`FINAL maxLen=${maxLen}`);
//   return maxLen;
// }
// console.log(longestProductiveStreakDebug(days,k));

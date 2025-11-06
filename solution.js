function solution(D) {
  const DAY_KEYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let sums = new Array(7).fill(0);
  let hasValue = new Array(7).fill(false);

  for (const dateString in D) {
    if (Object.hasOwnProperty.call(D, dateString)) {
      const value = D[dateString];
      const jsDayIndex = new Date(dateString).getUTCDay();
      const problemIndex = (jsDayIndex + 6) % 7;
      
      sums[problemIndex] += value;
      hasValue[problemIndex] = true;
    }
  }
  
  let lastFoundIndex = 0;
  for (let i = 1; i < 7; i++) {
    if (hasValue[i]) {
      const gapSize = i - lastFoundIndex;
      
      if (gapSize > 1) {
        const prevValue = sums[lastFoundIndex];
        const nextValue = sums[i];
        const totalDiff = nextValue - prevValue;
        
        for (let j = 1; j < gapSize; j++) {
          const missingDayIndex = lastFoundIndex + j;
          const interpolatedValue = prevValue + (totalDiff * j) / gapSize;
          sums[missingDayIndex] = Math.round(interpolatedValue);
        }
      }
      lastFoundIndex = i;
    }
  }
  
  const outputD = {};
  for (let i = 0; i < 7; i++) {
    outputD[DAY_KEYS[i]] = sums[i];
  }
  
  return outputD;
}

//  Example 1 
const D1 = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};
console.log("Example 1 Output:", solution(D1));


// Example 2 
const D2 = {
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
};
console.log("Example 2 Output:", solution(D2));

// Additional Test Case (Single Day Gap) 
const D3 = {
  '2020-01-06': 10,
  '2020-01-08': 20,
  '2020-01-12': 0
};
console.log("Example 3 Output:", solution(D3));

module.exports = solution;
const solution = require('./solution');

// Test for Example 1 
test('Example 1: Should correctly sum values for all days', () => {
  const D1 = {
    '2020-01-01': 4, '2020-01-02': 4, '2020-01-03': 6,
    '2020-01-04': 8, '2020-01-05': 2, '2020-01-06': -6,
    '2020-01-07': 2, '2020-01-08': -2
  };
  const expected = {
    'Mon': -6, 'Tue': 2, 'Wed': 2, 'Thu': 4,
    'Fri': 6, 'Sat': 8, 'Sun': 2
  };
  expect(solution(D1)).toEqual(expected);
});

// Test for Example 2 
test('Example 2: Should correctly interpolate for Thu & Fri', () => {
  const D2 = {
    '2020-01-01': 6,  
    '2020-01-04': 12, 
    '2020-01-05': 14, 
    '2020-01-06': 2,  
    '2020-01-07': 4   
  };
  const expected = {
    'Mon': 2, 'Tue': 4, 'Wed': 6, 'Thu': 8,
    'Fri': 10, 'Sat': 12, 'Sun': 14
  };
  expect(solution(D2)).toEqual(expected);
});

// Test for Single-day gap 
test('Should correctly interpolate a single day (mean)', () => {
  const D3 = {
    '2020-01-06': 10, 
    '2020-01-08': 15, 
    '2020-01-12': 0   
  };
  
  const expected = {
    'Mon': 10, 'Tue': 13, 'Wed': 15, 'Thu': 11,
    'Fri': 8, 'Sat': 4, 'Sun': 0
  };
  expect(solution(D3)).toEqual(expected);
});
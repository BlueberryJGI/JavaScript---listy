const assert = require('assert').strict;
/**
 * Inserts first array into second at specific index
 * 
 * @param {Array} arrayFirst - array to be inserted
 * @param {Array} arraySecond - array to insert into
 * @param {Array} index - at what index to insert the array
 * @returns {Array} merged arrays at declared point
 */
function frankenSplice(arrayFirst, arraySecond, index){
  const copyOfFirstArray = arrayFirst.slice();
  const copyOfSecondArray = arraySecond.slice();
  const secondPartOfSecondArray = copyOfSecondArray.splice(index);  
  return copyOfSecondArray.concat(copyOfFirstArray, secondPartOfSecondArray);
}

assert.deepEqual(frankenSplice([1,2,3], [4,5], 1), [4, 1, 2, 3, 5]);
assert.deepEqual(frankenSplice([],[], 0), []);
console.log("all tests passed")
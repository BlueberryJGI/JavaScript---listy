const assert = require('assert').strict;
/**
 * Checks if provided word is a palindrome
 * 
 * @param {string} word - word to be checked
 * @returns {boolean} - indication (true/false) if word is a palindrome
 */
function isPalindrome(word){
  const wordArray = word.toLowerCase().split("");
  let isPalindromeFlag = true; 
  const wordArrayLengthToCheck = Math.floor(wordArray.length);
  for (let i=0; i<wordArrayLengthToCheck; i++){
    if(wordArray[i] != wordArray[wordArray.length - i - 1]){
      isPalindromeFlag = false;
    }
  }
  return isPalindromeFlag;
}

/**
 * Finds words in array that are NOT a palindrome
 * 
 * @param {Array} words - array of words to be checked
 * @returns {Array} contains indexes of words in provided array that are not palindrome
 */
function findPalindromeBreaks(words){
  const wordsCount = words.length;
  const palindromeResultArray = [];
  for (let i=0; i<wordsCount; i++){
    if (!isPalindrome(words[i])){
      palindromeResultArray.push(i)
    }
  } 
  return palindromeResultArray;
}

/**
 * finds repeated groups of word of declared length
 * 
 * @param {Array} words - array of words to analyze
 * @param {number} phraseLength - length of groups to be analyzed
 * @returns {Array} an array containing indexes of first and next beginning of repeting group
 */
function findRepeatedPhrases(words, phraseLength){
  const result = [];
  for (let i=0; i<(words.length - phraseLength); i++){
    const phraseArray = [];
    for (let j=i; j<(phraseLength + i); j++){
      phraseArray.push(words[j])
    }

    for (let j=(i+1); j<(words.length - phraseLength + 1); j++){
      const compareArray = [];
      for (let k=j; k<(phraseLength + j); k++){
        compareArray.push(words[k]);
      }

      if(phraseArray.join() === compareArray.join()){
        result.push(i,j);
      }
    }
  }
  return result;
}

/**
 * Merges multiple texts to analize through functions to find words that are not
 * palindroms and repeated groups of words
 * 
 * @param {Array} texts - array of arrays containing word groups to be analyzed
 * @param {number} phraseLength - length of groups to be analyzed
 * @returns {Array}
 */
function analyzeTexts(texts, phraseLength){
  const analyzedArray = [];
  if (!texts.length || !phraseLength){
    return analyzedArray;
  }

  for (const text of texts){
    analyzedArray.push({
      palindromeBreaks : findPalindromeBreaks(text),
      repeatedPhrases : findRepeatedPhrases(text, phraseLength)
    })
  }
  return analyzedArray;
}

assert.strictEqual(isPalindrome('kajak'), true);
assert.strictEqual(isPalindrome('nieJest'), false);
assert.deepEqual(findPalindromeBreaks(['aba', 'ab', 'baba']), [1, 2]);
assert.deepEqual(findPalindromeBreaks([]), []);
assert.deepEqual(findRepeatedPhrases(['tu', 'nic', 'nie', 'ma'], 2), [])
assert.deepEqual(findRepeatedPhrases(['the', 'cat', 'sat', 'the', 'cat'], 2), [0, 3]);
assert.deepEqual(analyzeTexts([], 0), []);
assert.deepEqual(analyzeTexts([['the', 'cat', 'sat', 'the', 'cat'], ['aba', 'ab', 'baba']], 2), [
  { palindromeBreaks: [ 0, 1, 2, 3, 4 ], repeatedPhrases: [ 0, 3 ] },
  { palindromeBreaks: [ 1, 2 ], repeatedPhrases: [] }
])
console.log('all tests passed')
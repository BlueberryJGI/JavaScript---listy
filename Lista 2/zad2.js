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
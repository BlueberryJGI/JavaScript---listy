const shuffledFragments = [
  { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];

/**
 * Merges array by removing undefined values from it
 * 
 * @param {Array} arrayOfFragments - array we want to erease undefined values from
 * @returns {Array} array that does not contain undefined values
 */
function compactFragments(arrayOfFragments){
  const arrayWithoutUndefined = arrayOfFragments.splice();
  let compactedFlag = false;
  for (let i=0; i<arrayOfFragments.length; i++){
    if(arrayWithoutUndefined[i] === undefined){
      arrayWithoutUndefined.splice(i, 1);
      compactedFlag = true;
    }
  }
  if(compactedFlag){
    console.log('[COMPACTED]');
  }
  return arrayWithoutUndefined;
}

const compactedSuffledFragments = compactFragments(shuffledFragments);

/**
 * sorts array (without undefined values) by it's id (with bubble sort)
 * 
 * @param {Array} arrayWithoutUndefined - array containing objects with id to be sorted
 * @returns {Array} array sorted by values id's
 */
function sortFragments(arrayWithoutUndefined){
  const arraySortedById = arrayWithoutUndefined.splice();
  for (let i=0; i<arraySortedById.length; i++){
    for (let j=0; j< (arraySortedById.length - i - 1); j++){
      if(arraySortedById[j]>arraySortedById[j+1]){
        const temporary = arraySortedById[j];
        arraySortedById[j] = arraySortedById[j+1];
        arraySortedById[j+1] = temporary;
      }
    }
  }
  return arraySortedById;
}

const sortedFragments = sortFragments(compactedSuffledFragments)


function dedupeFragments(sortedArray){
  const duplicateIndexes = [];
  // to continue here
}
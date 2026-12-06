function frankenSplice(arrayFirst, arraySecond, index){
  const copyOfFirstArray = arrayFirst.slice();
  const copyOfSecondArray = arraySecond.slice();
  const secondPartOfSecondArray = copyOfSecondArray.splice(index);  
  return copyOfSecondArray.concat(copyOfFirstArray, secondPartOfSecondArray);
}

console.log(frankenSplice([1,2,3], [4,5], 1));

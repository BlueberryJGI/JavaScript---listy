/**
 * creates an array with complimentary DNA sequence to provided sequence
 * 
 * @param {string} dnaSequence - DNA sequence
 * @returns {Array} complimentary nucleotides with nucleotides from provided sequence
 */
function pairElement(dnaSequence){
    const dnaArray = dnaSequence.split('');
    const pairedArray = [];
    for (let i=0; i<dnaArray.length; i++){
        switch (dnaArray[i]){
            case "A":
                pairedArray.push(["A", "T"]);
                break;
            case "T":
                pairedArray.push(["T", "A"]);
                break;
            case "C":
                pairedArray.push(["C", "G"]);
                break;
            case "G":
                pairedArray.push(["G", "C"]);
            }
    }
    return pairedArray;
}

console.log(pairElement("CTCTA"));
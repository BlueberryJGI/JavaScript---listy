const assert = require('assert').strict;
const inventory = [];

/**
 * looks for product by its name in inventory array
 * 
 * @param {string} productName - name of the product 
 * @returns index of searched product (-1 if not found)
 */
function findProductIndex(productName){
  const inventoryNames = [];
  for (let i=0; i<inventory.length; i++){
    inventoryNames.push(inventory[i].name.toLowerCase());
  }
  return inventoryNames.indexOf(productName.toLowerCase());
}

/**
 * adds product or quantity of an existing product to inventory array
 * 
 * @param {object} productObject - object to be added to inventory array 
 */
function addProduct(productObject){
  const productName = productObject.name.toLowerCase();
  let isThereProductFlag = false;
  for (let i=0; i<inventory.length; i++){
    if(inventory[i].name.toLowerCase().includes(productName.toLowerCase())){
      inventory[i].quantity += productObject.quantity;
      console.log(`${productName} quantity updated`);
      isThereProductFlag = true;
      break;
    }
  }
  if(!isThereProductFlag){
    productObject.name = productObject.name.toLowerCase()
    inventory.push(productObject);
    console.log(`${productName} added to inventory`)
  }
}

/**
 * Removes quantity of product (or product if enough quantity declared) from
 * inventory array
 * 
 * @param {string} productName - name of product to be removed 
 * @param {number} quantity - quantity of product to be removed
 */
function removeProduct(productName, quantity){
  let isThereProductFlag = false;
  
  for (let i=0; i<inventory.length; i++){
    if(inventory[i].name.toLowerCase().includes(productName.toLowerCase())){
      if (inventory[i].quantity <= quantity){
        console.log(`Not enough ${productName.toLowerCase()} available, remaining pieces: ${inventory[i].quantity}`);
        inventory.splice(i, 1);
        isThereProductFlag = true;
        break;
      } else {
        inventory[i].quantity -= quantity;
        console.log(`Remaining ${productName.toLowerCase()} pieces: ${inventory[i].quantity}`);
        isThereProductFlag = true;
        break;
      }
    }
  }
  if (!isThereProductFlag){
    console.log(`${productName.toLowerCase()} not found`);
  }
}

assert.strictEqual(findProductIndex("flour"), -1);
inventory.push({
    name: 'flour',
    quantity: 5
})
assert.strictEqual(findProductIndex('FlOuR'), 0)
console.log('all tests passed');
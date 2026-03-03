let fruits = {
  tropical: ["mango", "pineapple"],
  berries: ["strawberry", "blueberry"],
  citrus: ["orange", "lemon"]
};
 
console.log("Blueberry:", fruits.berries[1]);
console.log("Mango:", fruits.tropical[0]);
console.log("Lemon:", fruits.citrus[1]);
 console.log("Total categories:", Object.keys(fruits).length);
 
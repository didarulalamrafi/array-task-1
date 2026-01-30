// 4. Checking if it's an Array
// Instructions:

// Create different variables, each containing either an array or a non-array value.

// Now use isArray to check if each variable is an array.

// Print a message to the console indicating whether each variable is an array or not.

const friends = "Rafi";
const education = 10;
const book = ["Javascript", "Math", "Sirat", "Accounting"];
if(Array.isArray(friends)){
    console.log(friends, "is a Array")
}
else if(Array.isArray(education)){
    console.log(education, "Is a Array")
}

else if(Array.isArray(book)){
    console.log(book, "Is a Array")
}
else{
    console.log("This is not Array")
}

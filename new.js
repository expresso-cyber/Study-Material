// find the maximum product of two numbers from a given array

const arr = [-3,-10,-1]

// delete arr in one line
// Method 1
arr.splice(0,arr.length)
console.log(arr)

// Method 2
let arr1 = [1,2,9]
arr1.length = 0;
console.log(arr1)

// function maxProduct(arr){

//     if (arr.length < 2) return null;

//     let isSorted = true;
//     for(let i = 1; i<arr.length; i++){
//         if(arr[i] < arr[i-1]){
//             isSorted = false
//             break
//         }
//     }

//     let sorted = arr

//     if(!isSorted){
//         sorted = [...arr].sort((a,b) => a-b)
//     }

//     const len = sorted.length

//     return Math.max(sorted[len - 1] * sorted[len - 2], sorted[0] * sorted[1])
// }

// console.log(maxProduct(arr))

// Q) merge two objects
const obj1 = {
    name1: "Roshan",
    age1: 22
}

const obj2 = {
    name: "Rahul",
    age: 24
}

const mergeObj = {...obj1 , ...obj2}
console.log(mergeObj)


// Q provide rest parameter example
function add(...nums){
    let sum = 0
    for(let num of nums){
        sum += num
    }
    return sum
}

console.log(add(1,2,3,4,5))


// 3. Splitting the First Few Items from an Array(Array Destructuring)

// When you want to grab the first item(or two) into dedicated variables and group everything else into a new array.
//     javascript
const leaderboard = ["Roshan", "Rahul", "Sneha", "Amit"];

const [champion, runnerUp, ...everyoneElse] = leaderboard;


// 2. Required Parameters + Optional Extra Items

// When your function needs one or two specific inputs first, followed by a flexible list of extra items. (Remember: the rest parameter must always be last.)
// javascript
function announceWinner(tournamentName, firstPlace, ...otherParticipants) {
    console.log(`Tournament: ${tournamentName}`);
    console.log(`Winner: ${firstPlace}`);
    console.log(`Thanks for playing: ${otherParticipants.join(", ")}`);
}

announceWinner("Mumbai Chess Open", "Roshan", "Rahul", "Sneha", "Amit");
// Winner: Roshan
// Thanks for playing: Rahul, Sneha, Amit


// 4. Removing a Property from an Object Safely(Object Destructuring)

// When you want to exclude one sensitive or unwanted property(like a password) from an object without mutating the original object.
//     javascript
const user = {
    id: 101,
    name: "Roshan",
    password: "secretPassword123",
    city: "Vasai-Virar"
};

// Pull 'password' out, and collect the REST into 'safeUserData'
const { password, ...safeUserData } = user;

console.log(safeUserData);
// { id: 101, name: "Roshan", city: "Vasai-Virar" } (No password!)
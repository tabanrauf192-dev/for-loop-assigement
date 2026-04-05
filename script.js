
// Practice Questions

// 1. Forward Counting
// a) Print numbers from 1 to 10 using a for loop.
for(let i=1; i<=10; i++){
     console.log(i)
}


// 2. Backward Counting
// a) Print numbers from 10 to 1 using a for loop.
for(let i=10; i>=1; i--){
    console.log(i)
}


// 3. Even Numbers
// a) Print all even numbers between 1 and 20.
for(let i=1; i<=20; i++){
    if (i%2==0){
    console.log(i)
    }
}


// 4. Odd Numbersa
// a) Print all odd numbers between 1 and 20.
for(let i=1; i<=20; i++){
    if (i%2!==0){
    console.log(i)
    }
}


// 5. Multiples
// a) Print the table of 2 (2 × 1 to 2 × 10).
for(let i=1; i<=10; i++){
    console.log("2 x"+ i + " = " + (2*1))
}

// b) Print the table of 5 (5 × 1 to 5 × 10).
for (let i=1; i<=10; i++){
    console.log("5 x" + i + " = " + (5*1))
}


// 6. Nested For Loop
// a) Using a nested for loop, print the following pattern:
for (let i=1; i<=5; i++){
    let line = " ";
    for ( let j=1; j<=i; j++){
        line += "* ";
    }
    console.log(line);
}


// *

// * *

// * * *

// * * * *

// * * * * *
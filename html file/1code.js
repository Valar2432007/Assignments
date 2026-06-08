x =5;
while(x<20){
console.log(x);
x++;
}
while(x!=20){
console.log(x);
x++;
}
while(x==20){
console.log(x);
x++;
}

// Arrays in JS

var a = [1,2,3,4];

console.log(a);

for(var i=0; i<a.length; i++){
    console.log(a[i]);
}


// array is heterogeneous in JS

var b = [1,2,3,4,"hello",'a'];

console.log(b);

b[10] = 10;

console.log(b);


// for of

// inside this e variable every value of array comes

for(var e of b){
    console.log(e);
}
//puseh
a=[2,3,4,5,6];
a.push(10);
console.log(a);

//pop
a.pop();
console.log(a);

//shift
a.shift();
console.log(a);

//unshift
a.unshift(1);
console.log(a);

//question3
var arr1 = [1,2,3,4];
var arr2 = [5,6,7,8];

var newarr = [];

for(var i=0; i<arr1.length; i++){

    newarr.push(arr1[i] + arr2[i]);
}

console.log(newarr);

 
//question2

var arr = [1,2,3,4,5];
var target = 4;

var start = 0;
var end = arr.length - 1;

while(start <= end){

    var mid = Math.floor((start + end) / 2);

    if(arr[mid] == target){
        console.log("yes");
        break;
    }

    if(arr[mid] < target){
        start = mid + 1;
    }
    else{
        end = mid - 1;
    }
}
// let a=[1,2,3,4,5];
// let sum=0;
// for(let i=0;i<a.length;i++){
//     sum+=a[i];
// }   
// console.log(sum);

function sum(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum;
}
arr=[1,3,4,5,6]
console.log(sum(arr));
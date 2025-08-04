function maxvistors(visits, k){
 let maxvistors = 0;
 for(let i = 0; i <= visits.length - k; i++){
    let currentSum = 0;
    for(let j = i ;j < i + k; j++){
        currentSum += visits[j]   
    }  
    maxvistors = Math.max(maxvistors, currentSum);
}
return maxvistors;
}
let visits = [10, 20, 30, 40, 50, 60, 70]  
let k = 3
console.log(maxvistors(visits,k));

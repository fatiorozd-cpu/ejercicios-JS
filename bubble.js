let myBubble = [3, 6, 12, 5, 100, 1 ]

const burstBubble =  (arr) => {
 let swapped;
do{
 swapped = false;
    for ( let i = 0; i < arr.length - 1; i++){
        if (arr [i]  > arr [ i + 1 ]) { 
         [myBubble [i] , myBubble [ i + 1]] = [myBubble [ i+ 1] , myBubble[i]];
    swapped = true;
        }
    }
}      while (swapped);
return arr;
} ;

console.log(burstBubble (myBubble));
 
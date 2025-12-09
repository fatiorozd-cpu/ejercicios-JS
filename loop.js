let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
//# 1 Write a command that prints out all of the people in the list.
console.log (people);

//# 2 Write the command to remove "Dani" from the array.
people.splice(1, 1,);
console.log (people);

//# 3 Write the command to remove "Juan" from the array
people.splice(2,1);
console.log (people);

//# 4 Write the command to move "Luis" to the front of the array
const indexLuis = people.indexOf ("Luis");
const [luis] = people.splice(indexLuis, 1);
people.unshift(luis);
console.log (people);

//# 5 Write the command to add your name to the end of the array
people.push("Fátima");
console.log(people);

//# 6 Using a loop, iterate through this array and after console.log "Maria", exit from the loop. (usar break)
for (let i= 0; i< people.length; i++) {
    console.log(people[i]);
    if (people [i] == "Maria" ){
        console.log("Se encontró a Maria");
        break;
    }
    
}

//# 7 Write the command that gives the indexOf where "Maria" is located
let indexMaria = people.indexOf(`Maria`)
console.log (indexMaria)


let name = {
    firstName : "Muhammad",
    lastName : "Sajjad"
}

let name2 = {
    firstName : "Muhammad",
    lastName : "Sajjad"
}

printFullName = function (hometown, state){
    console.log(this.firstName + " " + this.lastName + " from " + hometown + ", " + state);
}


//call method
printFullName.call(name, "Karachi", "Sindh");
printFullName.call(name2, "Lahore", "Punjab");

//apply method
printFullName.apply(name, ["Karachi", "Sindh"]);
printFullName.apply(name2, ["Lahore", "Punjab"]);

//bind method
let printMyName = printFullName.bind(name, "Karachi", "Sindh");
printMyName();

let printMyName2 = printFullName.bind(name2, "Lahore", "Punjab");
printMyName2();
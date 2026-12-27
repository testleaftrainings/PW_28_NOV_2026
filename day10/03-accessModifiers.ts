

class EmployeeDetails{

public readonly eName : string // global porperty// by default it is public access modfier in TS
private  readonly ePhone : number

constructor(){

    this.eName = "Ravi" // the global property is assigned inside the constructor
    this.ePhone = 78979879
}


printDetails(){
    // this.eName="Hari"
    console.log(`The name of the emplyee is ${this.eName} and phone number is ${this.ePhone}`);
    

}


get readData(){ // this method will give permission to expose a private access modified property

    return this.ePhone // private variable ePhone is returned while calling readData by the object of the class this exposes a private variable 

}

set writeData(newPhone:number){

    this.ePhone=newPhone // private varibale ePhone is modified by prefixing a set keyword in front of a userdefined property writeData that can be called and assigned using the object of a class.

}

}

const empDetails = new EmployeeDetails()
empDetails.printDetails()
empDetails.eName // public modifier accessed outside the class
//empDetails.ePhone // private
console.log(empDetails.readData)
empDetails.writeData=123132313
console.log(empDetails.readData)
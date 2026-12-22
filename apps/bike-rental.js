


class Bike{

    #model;
    #quantity = 1;
    #isAvailable = true;

    constructor(name){
        this.#model = name;
    }

    rentBike(){
        if(this.#isAvailable){
            this.#quantity -= 1
            if(this.#quantity === 0) this.#isAvailable = false
            return true
        }
        return false
    }

    returnBike(){
        if(this.#quantity === 0){
            this.#isAvailable = false
        }
        this.#quantity++
        return true
    }

}


class Customer{
    
    #name;
    #email;

    constructor(name, email){
        this.#name = name;
        this.#email = email
    }
}


class Garage{

    #register = new Map()
    #customers = []
    #bikes = []

    get bikes(){
        return [...this.#bikes]
    }

    get customers(){
        return [...this.#customers]
    }

    addCustomer(custRef){
        let user = this.#customers.find(ele => ele === custRef)
        if(!user){
            this.#customers.push(custRef)
            return true
        }
        return false
    }

    addBike(bikeRef){
        let bike = this.#bikes.find(ele => ele === bikeRef)
        if(bike){
            bike.returnBike()
        } else{
            this.#bikes.push(bikeRef)
        }

        return true
    }

    rentBike(bikeRef, userRef){
        if(!this.#customers.find(ele === userRef)) throw new Error("No such cusomer exists")
        let bike = this.#bikes.find(ele => ele === bikeRef)
        if(bike.isAvailabe){
            bike.rentBike()
            this.#register.set(userRef, bikeRef)
            return true
        }
        return false
    }

    returnBike(bikeRef, userRef){
        if(!(this.#register.get(userRef) === bikeRef)) throw new Error("No Such record Exists!!")
        let bike = this.#bikes.find(ele => ele === bikeRef)
        bike.returnBike()
        return true
    }

}
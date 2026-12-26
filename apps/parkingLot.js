


// designing parking lot (BASICS)

// NOUNS
// what can be parke inside a PL -> cars, bikes, trucks (vehicles)
// vehicle needs space (s1, s2...)


// ACTIONS
// can assign space to a vehicle
// can usassign a space to vehicle



// INSIGHTS
// all vehicls have something in common --> can use a same base class | why? to reduce code duplicacy
//  to add a car we need to do new Car() | new Truck() | or we can do  --> new CreateVehicle('car') (FACTORY PATTERN)


class Vehicle{
    #id;
    #space;
    #wheels;

    constructor(id, space, wheels){
        this.#id = id;
        this.#space = space;
        this.#wheels = wheels;
    }

    get id(){ return this.#id; }
    get space(){ return this.#space; }
    get wheels(){ return this.#wheels; }
}


class Car extends Vehicle{

    constructor(id){
        super(id, 1, 4);
    }
}


class Truck extends Vehicle{

    constructor(id){
        super(id, 2, 6);
    }
}


class Bike extends Vehicle{

    constructor(id){
        super(id, 0.5, 2);
    }
}



class CreateVehicle{

    make(type, id){
        switch(type){

            case 'car' : return new Car(id);
            case 'truck' : return new Truck(id);
            case 'bike' : return new Bike(id);
            default : throw new Error(`Unknown vehicle type: ${type}`);
        }
    }
}




// now a space, --> x no. of spaces
// initially empty 
class Space{
    #id;
    #occupiedBy;

    constructor(id, occupiedBy = null){
        this.#id = id;
        this.#occupiedBy = occupiedBy;
    }

    fillSpace(vehicle){ this.#occupiedBy = vehicle }
    emptySpace(){ this.#occupiedBy = null }

    get id(){ return this.#id }
    get occupiedBy(){ return this.#occupiedBy }
    get isFree(){ return this.#occupiedBy !== null }
}


class ParkingLot{
    #lanes;

    constructor(){
        for(let i = 0; i < this.#lanes.length; i++){
            this.#lanes[i] = new Array.from({ length : 100 }, (_, i) => new Space(i+1))
        }
    }

    empty(k){
        this.#lanes[k].emptySpace()
    }

    fill(k, vehicle){
        this.#lanes[k].fillSpace(vehicle)
    }
}





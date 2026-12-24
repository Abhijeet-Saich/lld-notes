
class Iterator {
    constructor(collection) {
        this.collection = collection;
        this.index = 0;
    }

    hasNext() {
        return this.index < this.collection.length;
    }

    next() {
        if (!this.hasNext())
            return null;

        return this.collection[this.index++];
    }
}


let coll = new Iterator(['a','b','c','d','e'])

console.log(coll.next())
console.log(coll.next())
console.log(coll.next())
console.log(coll.next())
console.log(coll.next())
console.log(coll.next())
console.log(coll.next())



//group params = id, users, transactions


class Group{

    #members = []       //cannot be accessed directly, can only be modified using methods
    #expenses = []

    constructor({ name }){
        this.name = name;
        this.id = crypto.randomUUID();
    }

    get members(){
        return [...this.#members]
    }

    addMember(userRef){
        if(this.#members.includes(userRef)) return false   //do nothing if user is being added twice
        this.#members.push(userRef)
        return true
    }

    addExpense(expenseRef){
        let people = new Set([expenseRef.paidBy, ...expenseRef.participants])
        for(let ele of people){
            if(!(new Set(this.#members)).has(ele)) throw new Error(`One member is out of group : ${ele}`)
        }
        this.#expenses.push(expenseRef)
    }
}


export default Group
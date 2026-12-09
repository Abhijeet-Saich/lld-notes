

// params to create --> paidBy , split = [], groupId

class Payment{
    constructor({amount = 0, split = [], userRef, paidBy}){
        // this.group = groupRef
        this.split = split;
        this.paidBy = userRef;
        this.amount = amount;
        this.paidBy = paidBy;
    }
}


export default Payment
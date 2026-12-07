

class SqlQueryBuilder{

    #queryOptions = {
        select : '*',
        from : null,
        where : [],
        limit : null
    }

    constructor(){}

    select(...args){
        this.#queryOptions.select = args.join(', ')
        return this
    }
    
    from(table){
        this.#queryOptions.from = table
        return this
    }

    where(condition){
        this.#queryOptions.where.push(condition)
        return this
    }

    limit(lim){
        this.#queryOptions.limit = lim
        return this
    }

    build(){
        let sql = `SELECT ${this.#queryOptions.select} FROM ${this.#queryOptions.from}`

        if (this.#queryOptions.where.length) {
            sql += ` WHERE ${this.#queryOptions.where.join(' AND ')}`
        }
        if (this.#queryOptions.limit !== null) {
            sql += ` LIMIT ${this.#queryOptions.limit}`
        }

        return sql
    }

}

const sqqq = new SqlQueryBuilder()
console.log(sqqq)

const sql = new SqlQueryBuilder()
  .select("id", "county", "price")
//   .from("records")
//   .where("price > 100000")
//   .where("county = 'Middlesex'")
//   .limit(10)
//   .build();
// "SELECT id, county, price FROM records WHERE price > 100000 AND county = 'Middlesex' LIMIT 10"

console.log(sql)
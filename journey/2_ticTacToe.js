



// classes ---> game (tracks the changes on board) ()
// players --->


const statuses = Object.freeze({
    IN_PROGRESS: 'In Progress',
    WON: 'Won',
    DRAWN: 'Drawn'
})

class Board{
    #grid

    constructor(size){
        this.#grid = Array.from({length : size}, (_) => Array.from({length : size}))
    }

    get size(){ return this.#grid.length }

    inBounds(row,col){
        return row >= 0 && row < this.size && col >= 0 && col < this.size
    }

    isMarked(row,col){
        return this.#grid[row][col] !== undefined
    }

    cell(row,col){
        return this.#grid[row][col]
    }

    mark(row,col,mark){
        this.#grid[row][col] = mark
    }
}

class Game{
    #board
    #turn = 'X'
    #turns = 0
    #winner = null
    #userX = null
    #userO = null
    #status = statuses.IN_PROGRESS

    constructor(size, userX, userO){
        if(!(userX instanceof User) || !(userO instanceof User))
            throw new Error('Both players must be User objects')
        this.#board = new Board(size)
        this.#userX = userX
        this.#userO = userO
    }

    play(row,col){
        if(!this.#board.inBounds(row,col)) throw new Error("Co-ordinates are out of bound")
        if(this.#board.isMarked(row,col)) throw new Error('Position already marked')
        if(this.#status !== statuses.IN_PROGRESS) throw new Error('Rejected, game is over')

        const mark = this.#turn
        this.#board.mark(row,col,mark)
        this.#turn = (mark === 'X') ? 'O' : 'X'
        this.#turns++
        return this.#checkWinner(row,col,mark)
    }

    #checkWinner(row,col,mark){
        const winner = this.#isWinningMove(row,col,mark) ? mark : null
        if(winner){
            this.#winner = (mark === 'X') ? this.#userX : this.#userO
            this.#status = statuses.WON
        }
        else if(this.#turns === this.#board.size ** 2) this.#status = statuses.DRAWN
        return winner
    }

    // Only the lines through the last move can have been completed by it,
    // so we check its row, its column, and the diagonals it sits on.
    #isWinningMove(row,col,mark){
        const size = this.#board.size
        const indexes = Array.from({length : size}, (_, i) => i)

        const rowCells  = indexes.map(i => [row, i])
        const colCells  = indexes.map(i => [i, col])
        const diagCells = indexes.map(i => [i, i])
        const antiCells = indexes.map(i => [i, size - 1 - i])

        const fullLine = cells => this.#countMarks(cells, mark) === size

        if(fullLine(rowCells)) return true
        if(fullLine(colCells)) return true
        if(row === col && fullLine(diagCells)) return true
        if(row + col === size - 1 && fullLine(antiCells)) return true
        return false
    }

    #countMarks(cells, mark){
        return cells.filter(([r,c]) => this.#board.cell(r,c) === mark).length
    }

    get userX(){ return this.#userX }
    get userO(){ return this.#userO }
    get winner(){ return this.#winner }
    get status(){ return this.#status }

}

class User{
    #id
    #name

    constructor(id, name){
        this.#id = id;
        this.#name = name;
    }

    get id(){ return this.#id }
    get name(){ return this.#name }
}

// ---- demo: two random players, then the sample game ----
const NAMES = ['Asha', 'Ravi', 'Mia', 'Leo', 'Noor', 'Kai']
const randomName = () => NAMES[Math.floor(Math.random() * NAMES.length)]
const randomId = () => Math.floor(Math.random() * 10000)

const game = new Game(
    3,
    new User(randomId(), randomName()),
    new User(randomId(), randomName())
)

game.play(0, 0) // X
game.play(0, 1) // O
game.play(1, 1) // X
game.play(2, 1) // O
game.play(2, 2) // X wins

try {
    game.play(0, 2) // rejected, game is over
} catch (e) {
    console.log(e.message)
}

console.log('X:', game.userX?.name, '| O:', game.userO?.name)
console.log('status:', game.status)
console.log('winner:', game.winner?.name)


//ISSUE class
class Issue{

    #id;
    #title;
    #reportedBy;
    #status = 'open';
    #comments = []
    #assignee

    // for each status, the statuses we can move to from it
    static moves = {
        "open": ["in progress"],
        "in progress": ["resolved", "open"],
        "resolved": ["closed", "open"],
        "closed": ["open"]
    };

    constructor(id, title, user){
        this.#id = id;
        this.#title = title;
        this.#reportedBy = user
    }

    get id(){ return this.#id }
    get title(){ return this.#title }
    get status(){ return this.#status }
    get reportedBy(){ return this.#reportedBy }
    get comments() {return [...this.#comments]}
    get assignee(){ return this.#assignee }

    moveTo(newStatus){
        if(!Object.keys(Issue.moves).includes(newStatus)) throw new Error(`Invalid status: ${newStatus}`);

        const allowed = Issue.moves[this.#status];
        if(!allowed.includes(newStatus)){
            const options = allowed.map(s => `"${s}"`).join(" or ");
            throw new Error(`Cannot move status from "${this.#status}" to "${newStatus}": from "${this.#status}" you can only move to ${options}`);
        }
        else if(newStatus === "in progress" && !this.#assignee){
            throw new Error(`Cannot move status to "in progress": issue is still unassigned`);
        }

        this.#status = newStatus;
    }

    setAssignee(user){
        if(!user) throw new Error("User is required!!")
        this.#assignee = user
    }

    addComment(author, text){
        this.#comments.push(new Comment(author, text))
    }
}

//USER class
class User{

    #id;
    #name;

    constructor(id, name){
        this.#id = id;
        this.#name = name;
    }

    get id(){ return this.#id }
    get name(){ return this.#name }
}

//COMMENT class
class Comment{

    #author;
    #text;

    constructor(author, text){
        if(!text || !text.trim()) throw new Error("text cannot be empty");
        this.#author = author;
        this.#text = text;
    }

    get author(){ return this.#author }
    get text(){ return this.#text }
}


function mustFail(name, fn) {
  try { fn(); } catch (e) { console.log("PASS", name, "-", e.message); return; }
  console.log("FAIL", name, "- no error was thrown");
}

const asha = new User(1, "Asha");
const ben = new User(2, "Ben");
const issue = new Issue(1, "Login button not working", ben);

mustFail("start without assignee", () => issue.moveTo("in progress"));

issue.setAssignee(asha);
issue.moveTo("in progress");
console.log(issue.status === "in progress" ? "PASS" : "FAIL", "start after assigning");
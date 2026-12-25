
//ISSUE class
class Issue{

    #id;
    #title;
    #reportedBy;
    #status = 'open';
    #comments = []
    #assignee
    #events = []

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
        let from = this.#status; 
        this.#status = newStatus;
        this.#notify({id : this.#id, from, to : this.#status, reporter : this.#reportedBy})
    }

    setAssignee(user){
        if(!user) throw new Error("User is required!!")
        this.#assignee = user
    }

    addComment(author, text){
        this.#comments.push(new Comment(author, text))
    }

    subscribe(listener){
        this.#events.push(listener)
    }

    #notify(event){
        this.#events.forEach(listener => {

            try {
                listener.update(event)
            } catch (error) {
                console.log('Listener Failed ', error.message)                
            }
        })
    }
}

//EVENTS
class EmailNotifier{
    update(event){
        console.log(`The issue with ID : ${event.id} has been changed to ${event.status}`)
    }
}

class SlackNotifier{
    update(event){
        console.log(`The issue with ID : ${event.id} has been changed to ${event.status}`)
    }
}

class HistoryRecorder{

    #logs = []

    update(event){
        this.#logs.push(`The issue with ID : ${event.id} has been changed to ${event.to} from ${event.from}`)
    }

    get logs(){ return [...this.#logs] }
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

//TEST
const reporter = new User(1, "Asha");
const assignee = new User(2, "Ravi");
const issue = new Issue(101, "Login button not working", reporter);

const historyRecorder = new HistoryRecorder();
const emailNotifier = new EmailNotifier();
issue.subscribe(historyRecorder);
issue.subscribe(emailNotifier);

issue.setAssignee(assignee);
issue.moveTo("in progress");
issue.moveTo("resolved");

console.log("Final status:", issue.status);
console.log("History logs:", historyRecorder.logs);

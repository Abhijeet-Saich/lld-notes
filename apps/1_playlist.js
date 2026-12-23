
//SONG class
class Song{
    // properties can be modified using class methods only
    #name;
    #length;

    constructor(name, length){
        this.#name = name;
        this.#length = length;
    }

    get name(){
        return this.#name  //read only access to private field
    }

    get length(){
        return this.#length
    }
}


//PLAYLIST class
class Playlist{

    #name
    #songs = []
    #max_songs = 3

    constructor(name){
        this.#name = name;
    }

    get name(){ return this.#name }
    get songs(){ return [...this.#songs] }


    addSong(song){
        if(this.#songs.length === this.#max_songs) return false
        let exist = this.#songs.find(ele => ele.name === song.name)
        if(exist) return false
        this.#songs.push(song)
        return true
    }

    removeSong(song){
        let arr = this.#songs.filter(ele => ele.name !== song.name)
        this.#songs = arr
        return true
    }

    totalLength(){
        return this.#songs.reduce((agg, ele)=>  agg += ele.length, 0)
    }
}

let s1 = new Song("Rain", 200)
let s2 = new Song("Sun", 180)
let s3 = new Song("Moon", 240)
let s4 = new Song("Star", 100)

let p1 = new Playlist("ppp")

p1.addSong(s1)
p1.addSong(s2)
p1.addSong(s3)
p1.addSong(s4)
p1.removeSong(s2)
console.log(p1.totalLength())



//USER class
// class User{

//     #name
//     #playlists = []

//     constructor(name){
//         this.#name = name
//     }

//     get name(){ return this.#name }
//     get playlist(){ return this.#playlists }

//     #exists(playlist){
//         return this.#playlists.find(ele => ele === playlist)
//     }

//     addPlaylist(playlist){
//         if(this.#exists(playlist)) return false
//         this.#playlists.push(playlist)
//         return true
//     }

//     removePlaylist(playlist){
//         let pl = this.#playlists.filter(ele !== playlist)
//         this.#playlists = pl
//     }

//     addSong(playlist, song){
//         if(!this.#exists(playlist)) return false
//         return playlist.addSong(song)
//     }
    
//     removeSong(playlist, song){
//         if(!this.#exists(playlist)) return false
//         return playlist.removeSong(song)
//     }
// }



// let s1 = new Song('syren', "4:23")
// let s2 = new Song('syren2', "4:20")
// console.log(s1.name)


// let p1 = new Playlist('Hiphop')
// p1.addSong(s1)
// p1.addSong(s2)
// console.log(p1.songs)
// p1.removeSong(s1)
// console.log(p1.songs)

// let u1 = new User("Abhijeet")
// let s3 = new Song("chiklu")
// u1.addPlaylist(p1)
// u1.addSong(p1, s3)

// console.log(u1.playlist)
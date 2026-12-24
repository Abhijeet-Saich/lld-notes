
class Auth       { login(site) { return "token_abc"; } }
class Search     { find(token, county, docId) { return `https://records/${county}/${docId}.pdf`; } }
class Downloader { get(token, url) { return `<pdf bytes from ${url}>`; } }
class Storage    { save(name, data) { return `/files/${name}`; } }



class RecordFacade {
  constructor() {
    this.auth = new Auth();             // composition: the facade HAS these four
    this.search = new Search();
    this.downloader = new Downloader();
    this.storage = new Storage();
  }

  fetch(county, docId) {
    const token = this.auth.login(county);                  // 1. log in to that county's site
    const url = this.search.find(token, county, docId);     // 2. find the document's URL
    const pdf = this.downloader.get(token, url);            // 3. download it
    return this.storage.save(`${county}-${docId}.pdf`, pdf); // 4. save it, return the path
  }
}

new RecordFacade().fetch("middlesex", "12345");   // "/files/middlesex-12345.pdf"
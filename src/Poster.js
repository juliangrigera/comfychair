const Paper = require("./Paper");

class Poster extends Paper{
    constructor(title, authors, correspondingAuthor, sources){
        super(title, authors, correspondingAuthor);
        this._sources = sources;
    }
    sources(){
        return this._sources;
    }
}

module.exports = Poster;
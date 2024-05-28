const Paper = require("./Paper");

class RegularPaper extends Paper{
    constructor(title, authors, correspondingAuthor, abstract){
        super(title, authors, correspondingAuthor);
        this._abstract = abstract;
    }
    abstract(){
        return this._abstract;
    }
}

module.exports = RegularPaper;
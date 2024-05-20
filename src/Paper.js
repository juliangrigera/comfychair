class Paper{
    constructor(title, abstract, authors, correspondingAuthor){
        this._title = title;
        this._abstract = abstract;
        this._reviews = [];
        this._authors = authors;
        this._correspondingAuthor = correspondingAuthor;
    }
    title(){
        return this._title;
    }
    abstract(){
        return this._abstract;
    }
    reviews(){
        return this._reviews;
    }
}

module.exports = Paper;
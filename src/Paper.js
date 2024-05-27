const Review = require("./Review");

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
    addReview(reviewer, review, score){
        if (this.reviewsCount() < this.constructor.allowedReviews)
            this._reviews.push(new Review(reviewer, review, score));
        else throw(new Error("Cannot allow any more reviews"))
    }
    reviewsCount(){
        return this.reviews().length;
    }
    score(){
        if (this.reviewsCount() > 0){
            let sum = this.reviews().reduce( (partialSum, review) => partialSum + review.score(), 0 );
            return sum / this.reviewsCount();
        }
        else 
            return 0;
    }
}

Paper.allowedReviews = 3;

module.exports = Paper;
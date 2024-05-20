const {Bid, Interests} = require("./Bid");

class Conference{
    constructor(){
        this._name = "";
        this._programCommittee=[];
        this._chairs=[];
        this._papers=[];
        this._bids=[];
    }
    name(){
        return this._name;
    };
    programCommittee(){
        return this._programCommittee;
    };
    reviewers(){
        return this._programCommittee;
    };
    chairs(){
        return this._chairs;
    };
    addChair( user ){
        this._chairs.push(user);
    };
    addReviewer(user){
        this._programCommittee.push(user);
    }
    submit(paper){
        this._papers.push(paper);
    }
    papers(){
        return this._papers;
    }
    bids(){
        return this._bids;
    }
    enterBid(paper, reviewer, interest){
        if(this.bidExistsFor(paper, reviewer)){
            let existing =  this.bidFor(paper, reviewer);
            existing.setInterest(interest);
        }
        else{
            let bid = new Bid(paper, reviewer, interest);
            this._bids.push(bid);
        }
    }
    bidExistsFor(paper, reviewer){
        return typeof(this.bidFor(paper, reviewer)) != "undefined";
    }
    bidFor(paper, reviewer){
        return this._bids.find( (suspect) => (suspect.paper() == paper) && (suspect.reviewer()==reviewer) );
    }
    interestFor(paper, reviewer){
        return this.bidFor(paper, reviewer).interest();
    }
}

module.exports = Conference;
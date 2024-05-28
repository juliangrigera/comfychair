const {Bid, Interests} = require("./Bid");
const {ReceivingStage, BiddingStage} = require("./SessionStage");

class Session{
    constructor(){
        this._name = "";
        this._programCommittee=[];
        this._papers=[];
        this._bids=[];
        this._stage=new ReceivingStage();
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
    addReviewer(user){
        this._programCommittee.push(user);
    }
    canSubmit(paper){
        return  this._stage.canSubmit(this, paper);
    }
    submit(paper){
        this._stage.submit(this, paper)
    }
    papers(){
        return this._papers;
    }
    bids(){
        return this._bids;
    }
    setStage(stage){
        this._stage = stage;
    }
    closeSubmissions(){
        this._stage.closeSubmissions(this);
    }
    enterBid(paper, reviewer, interest){
        this._stage.enterBid(this, paper,reviewer,interest)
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

module.exports = Session;
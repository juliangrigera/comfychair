const { Bid } = require("./Bid");

class SessionStage{
    closeSubmissions(session){
        throw new Error("Cannot close the submission stage from the current stage.");
    }
    enterBid(session, paper, reviewer, interest){
        throw new Error("Cannot enter bids from the current stage.");
    }
    submit(session, paper){
        throw new Error("Cannot submit papers at this stage");
    }
    canSubmit(session, paper){
        return false;
    }
}

class ReceivingStage extends SessionStage{
    closeSubmissions(session){
        session.setStage(new BiddingStage());
    }
    submit(session, paper){
        session._papers.push(paper);
    }
    canSubmit(session, paper){
        return paper.isValid();
    }
}


class BiddingStage extends SessionStage{
    closeSubmissions(session){ 
        // Do Nothing 
    };
    enterBid(session, paper, reviewer, interest){
        if(session.bidExistsFor(paper, reviewer)){
            let existing =  session.bidFor(paper, reviewer);
            existing.setInterest(interest);
        }
        else{
            let bid = new Bid(paper, reviewer, interest);
            session._bids.push(bid);
        }
    }
}

module.exports = {ReceivingStage, BiddingStage};
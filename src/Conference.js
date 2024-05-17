class Conference{
    constructor(){
        this.name = "";
        this.programCommittee=[];
        this.chairs=[];
    }

    getName(){
        return this.name;
    }
    getProgramCommittee(){
        return this.programCommittee;
    }
    getChairs(){
        return this.chairs;
    }
    addChair( user ){
        this.chairs.push(user);
    }

}

module.exports = Conference;
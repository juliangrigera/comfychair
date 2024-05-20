const Conference = require("../src/Conference");
const User = require("../src/User");
const Paper = require("../src/Paper");
const {Bid, Interests} = require("../src/Bid");

let newConference;
let jaiio;
let juan, julian, matias;
let paper01, paper02, paper03;

beforeEach( ()=> {
    newConference = new Conference();
    jaiio = new Conference();
    juan = new User("Juan Gardey", "LIFIA, UNLP", "jgardey@lifia.ar", "123");
    julian = new User("Julián Grigera", "LIFIA, UNLP", "jgrigera@lifia.ar", "123");
    matias = new User("Matias Urbieta", "LIFIA, UNLP", "murbieta@lifia.ar", "123");
    paper01 = new Paper("A new approach on something", "Lorem Ipsum dolor sit amet", [juan, julian], juan);
    paper02 = new Paper("Another approach on something else", "Lorem Ipsum dolor sit amet", [matias, julian], matias);
    paper03 = new Paper("Yet another approach on something", "Lorem Ipsum dolor sit amet", [juan, matias], juan);
});

describe("A new Conference", () =>{
    it("should have an empty name", ()=> {
        expect(newConference.name()).toBe("");
    })

    it("should have an empty Program Committee", ()=>{
        expect(newConference.programCommittee()).toHaveLength(0);
    })

    it("should have an empty set of Chairs", ()=>{
        expect(newConference.chairs()).toHaveLength(0);
    })
})

describe("A Conference", ()=>{
    it("should be able to add chairs.", ()=>{
        jaiio.addChair(juan);
        expect(jaiio.chairs()).toContain(juan);
        expect(jaiio.chairs()).toHaveLength(1);
    })
    it("should be able to add PC members.", ()=>{
        jaiio.addReviewer(juan);
        expect(jaiio.reviewers()).toContain(juan);
        expect(jaiio.reviewers()).toHaveLength(1);
    })
    it("should allow paper submissions", ()=>{
        jaiio.submit(paper01);
        expect(jaiio.papers()).toContain(paper01);
    })
})

describe("The Conference's paper bidding process", ()=>{
    it("should receive bids", ()=>{
        jaiio.enterBid(paper02, juan, Interests.Interested);
        expect(jaiio.bidExistsFor(paper02, juan)).toBe(true);
        expect(jaiio.interestFor(paper02, juan)).toBe(Interests.Interested);
    })
    it("should allow overriding bids", ()=>{
        jaiio.enterBid(paper02, juan, Interests.Interested);
        const secondBid = () => {jaiio.enterBid(paper02, juan, Interests.Maybe)};
        expect(secondBid).not.toThrow();
        expect(jaiio.interestFor(paper02, juan)).toBe(Interests.Maybe);
        expect(jaiio.bids()).toHaveLength(1);
    })
})
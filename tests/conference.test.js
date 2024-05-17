const Conference = require("../src/Conference");
const User = require("../src/User");


let newConference;
let jaiio;
let juan = new User("Juan Gardey", "LIFIA, UNLP", "jgardey@lifia.ar", "123");

beforeEach( ()=> {
    newConference = new Conference();
    jaiio = new Conference();
});

test("A new Conference should have an empty name", ()=> {
    expect(newConference.getName()).toBe("");
})

test("A new Conference should have an empty Program Committee", ()=>{
    expect(newConference.getProgramCommittee()).toHaveLength(0);
})

test("A new Conference should have an empty set of Chairs", ()=>{
    expect(newConference.getChairs()).toHaveLength(0);
})

test("A Conference should be able to add chairs and reviewers (PC members)", ()=>{
    jaiio.addChair(juan);
    expect(jaiio.getChairs()).toContain(juan);
})
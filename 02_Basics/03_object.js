// singleton
// Object.create

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "priyan",
    "full name": "priyan patel",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "priyan@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "priyan@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "priyan@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
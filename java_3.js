/*
//map:
let users=[
    {id:1,name:"sara",age:30},
    {id:2,name:"ali",age:25},
    {id:3,name:"reza",age:35}
]
let userNames=users.map(function(user){return user.name})
console.log(userNames)
//2
let numbers=[10,20,30]
let doubleNumbers=numbers.map(function(number){return number*2})
console.log(doubleNumbers)
console.log(numbers)
*/




/*
//filter
let users = [
{ id: 1, name: "Sara", isActive: true },
{ id: 2, name: "Ali", isActive: false },
{ id: 3, name: "Reza", isActive: true },
{ id: 4, name: "Mina", isActive: false }
];

let activeUsers = users.filter(function(user) {
return user.isActive === true;
});

console.log(activeUsers);
console.table(activeUsers);



let numbers=[10,20,30,40]
let result1=numbers.map(function(num){return num*2})
let result2=numbers.filter(function(num){return num>=30})
console.log(result1)
console.log(result2)
*/


/*
//find
let transactions=[
    {id:101,amount:150000},
    {id:102,amount:300000},
    {id:103,amount:750000},
    {id:104,amount:200000},
    {id:105,amount:900000}
];
let transaction=transactions.find(function(tran){return tran.id===103})
console.log(transaction)*/


/*
//fehreste karbaran faal bedoone namayesh pass 
let users = [
{ id: 1, name: "Sara", password: "1234", isActive: true },
{ id: 2, name: "Ali", password: "5678", isActive: false },
{ id: 3, name: "Reza", password: "9876", isActive: true }
];
let response=users.filter(function (user){return user.isActive})
                  .map(function(user){return {id:user.id,name:user.name}})
console.table(response)*/


// namayeshe faghat mablaghe kif
/*let wallets=[
    {userId:1,balance:100000},
    {userId:2,balance:500000},
    {userId:3,balance:800000},
    {userId:4,balance:200000}
]
let walletBalances=wallets.map(function(wallet){return wallet.balance})
console.log(walletBalances)*/


//success va balaye 500000
/*let transactions = [
{ id: 101, amount: 150000, status: "success" },
{ id: 102, amount: 300000, status: "failed" },
{ id: 103, amount: 750000, status: "success" },
{ id: 104, amount: 200000, status: "failed" },
{ id: 105, amount: 900000, status: "success" }
];

let result=transactions.filter(function(tran){return tran.status ==="success" && tran.amount>500000})
console.table(result)*/


/*
let users = [
{ id: 1, name: "Sara", isActive: true, role: "admin" },
{ id: 2, name: "Ali", isActive: false, role: "user" },
{ id: 3, name: "Reza", isActive: true, role: "user" },
{ id: 4, name: "Mina", isActive: true, role: "admin" }
];

console.log(users.find(function(user){return user.id===3})) //karbar ba shenase 3
let activeUsers=users.filter(function(user){return user.isActive===true})//karbaran faal
console.table(activeUsers)
let activeUserNames=users.filter(function(user){return user.isActive})//name va role karbaran faal
                         .map(function(user){return {name:user.name,role:user.role}})
console.table(activeUserNames)
*/
/*function validatePayment(amount){
    if (amount<=0){
        return "invalid amount"
    }
    else if (amount>50000000){
        return "amount exceded"
    }
    else{
        return "payment accepted"
    }
}

validatePayment(-5)
*/

//
/*let users = [
{ id: 1, name: "Sara", role: "admin", isActive: true },
{ id: 2, name: "Ali", role: "user", isActive: false },
{ id: 3, name: "Reza", role: "user", isActive: true }
];
function checkAdminAccess(userId){
    if (userId<=0){
        return "Invalid Id"
    }

    let user=users.find(function (item){return item.id===userId})
    if (user===undefined){
        return "User Not Found"
    }

    if (isActive==="false"){
        return "Account disabled"
    }

    if (role!=="admin"){
        return "Access denied"
    }

    else{
        return "Access Granted"
    }
}
*/

//
/*let transactions = [
{ id: 101, userId: 1, amount: 500000, status: "success" },
{ id: 102, userId: 2, amount: 200000, status: "failed" },
{ id: 103, userId: 1, amount: 900000, status: "success" },
{ id: 104, userId: 3, amount: 100000, status: "pending" },
{ id: 105, userId: 2, amount: 700000, status: "success" }
];

function getSuccessfulPayments(userId){
    if (userId<=0){
        return "Invalid Id"
    }

    let successTransactions=transactions.filter(function(tran) {return tran.status=== "success" && tran.userId===userId})
    if (successTransactions.length===0){
        return "No Successful Payment"
    }

    let sum=0
    for (let i of successTransactions){
            sum+=i.amount
    }
    return sum
}
console.log(getSuccessfulPayments(1))
console.log(getSuccessfulPayments(2))
console.log(getSuccessfulPayments(3))
console.log(getSuccessfulPayments(-1))

*/


//Arrow Function:
//ravesh1
/*const calculateTransferFee=(amount,feePercent)=>{
    let fee=amount*feePercent/100
    return fee
}
console.log(calculateTransferFee(1000000,2))

//ravesh2(implicit return)
const calculateTransferFee2=(amount) => amount*0.02
console.log(calculateTransferFee2(1000000,2))
*/

//
/*let users = [
{ id: 1, name: "Sara", role: "admin", isActive: true },
{ id: 2, name: "Ali", role: "user", isActive: false },
{ id: 3, name: "Reza", role: "user", isActive: true }
];
//raveshe1
//let activeUsers=users.filter(function (user){return user.isActive})
//ravesh2
/*let activeUsers=users.filter(user=>user.isActive)
console.table(activeUsers)*/

//mesale badi
/*const result=users.filter(user=>user.isActive).map(user=>({id:user.id,name:user.name}))
console.table(result)*/


/*
//1
function calculateDiscount(price, discountPercent) {
let discount = price * discountPercent / 100;
return price - discount;
}

console.log(calculateDiscount(2000000, 15));

//2
const calculateDiscount2=(price, discountPercent)=>{let discount = price * discountPercent / 100 
    return price - discount}
console.log(calculateDiscount2(2000000, 15));

//3
const calculateDiscount3=(price,discountPercent) =>price-(price*discountPercent/100)
console.log(calculateDiscount3(2000000, 15))
*/


/*
let users = [
{ id: 1, name: "Sara", role: "admin", isActive: true ,walletBalance:2500000},
{ id: 2, name: "Ali", role: "user", isActive: false ,walletBalance:500000},
{ id: 3, name: "Reza", role: "user", isActive: true,walletBalance:1500000 },
{ id: 4, name: "Mina", role: "admin", isActive: true ,walletBalance:800000}
]
//1
let activeUsers=users.filter(user=>user.isActive)
console.table(activeUsers)
//2
let adminUsers=users.filter(user=>user.role==="admin")
console.table(adminUsers)
//3
let userNames=users.map(user=>user.name)
console.table(userNames)
//4
let user3=users.find(user=>user.id===3)
console.log(user3)
//5
let activeUsers2=users.filter(user=> user.isActive && user.walletBalance>1000000)
                      .map(user=>{return{name:user.name,walletBalance:user.walletBalance}})
console.table(activeUsers2)*/


/*
let transactions = [
{ id: 101, amount: 500000, type: "deposit", status: "success" },
{ id: 102, amount: 200000, type: "withdraw", status: "success" },
{ id: 103, amount: 300000, type: "withdraw", status: "failed" },
{ id: 104, amount: 900000, type: "deposit", status: "success" }
];

const calculateWithdrawFee = (transactions) => {

let successfulWithdraws = transactions.filter(
    tran => tran.type === "withdraw" && tran.status === "success"
);

let result = successfulWithdraws.map(tran => ({
    transactionId: tran.id,
    fee: tran.amount * 0.02
}));

return result;
};

console.table(calculateWithdrawFee(transactions));*/


//nested function
/*function sayHello(){
    function showMessage(){
        console.log("Hello")
    }
    showMessage()
}
sayHello()
*/

//closure
/*function sayHello(){
    let name="sara"
    function showMessage(){
        console.log("Hello "+name)
    }
    showMessage()
}
sayHello()*/


/*function createCounter(){
    let count=0

    function increase(){
        count++
        console.log(count)
    }
    return increase
}

let counter=createCounter()
counter()
counter()
counter()
*/



/*function createWallet(initialBalance){
    let balance=initialBalance
    return{
        deposit:function(amount){
            balance+=amount
            return balance
        },
        getBalance:function(){
            return balance
        }
    }
}
let myWallet=createWallet(1000000)
console.log(myWallet)
console.log(myWallet.getBalance())
myWallet.deposit(500000)
console.log(myWallet.getBalance())
*/


/*function createCounter(){
    let count=10

    return function (){
        count++
        return count
    }
}

let counter1=createCounter()
let counter2=createCounter()

console.log(counter1())
console.log(counter1())
console.log(counter2())
console.log(counter1())
let counter3=counter1
console.log(counter3())*/


/*
function createUser() {
let username = "Ali";
function showUsername() {
    console.log(username);
}
 showUsername();
}
createUser()
*/


/*function createUser() {
let username = "Ali";

function showUsername() {
    console.log(username);
}

return showUsername;
}

let myUser = createUser();

myUser();*/



/*function createCounter() {
let count = 0;


return function() {
    count++;
    return count;
};
}

let counter1 = createCounter();

let counter2 = counter1;

console.log(counter1());
console.log(counter2());
console.log(counter1());*/


/*
//async&sync
//1
console.log("1")

setTimeout(() => {
    console.log("2")
}, 1000);

console.log("3")

setTimeout(() => {
    console.log("4")
}, 0);

console.log("5")


//2
function sendNotification(){
    console.log("Notification Requested")

    setTimeout(() => {
        console.log("Notification sent")
    }, 3000);

    console.log("other task running")
}
sendNotification()


//3
function first() {
   console.log("first") 

   setTimeout(() => {
    console.log("second") 
   }, 0);

   console.log("third") 
}

function second(){
   console.log("forth") 
}

first()
second()
*/



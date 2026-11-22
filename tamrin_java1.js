//tamrin1
let users = [
{id: 1,name: "Sara",age: 28,isActive: true,role: "admin",walletBalance: 2500000},
{id: 2,name: "Ali",age: 22,isActive: false,role: "user",walletBalance: 500000},
{id: 3,name: "Reza",age: 35,isActive: true,role: "user",walletBalance: 1200000},
{id: 4,name: "Mina",age: 31,isActive: true,role: "admin",walletBalance: 800000},
{id: 5,name: "Nima",age: 19,isActive: false,role: "user",walletBalance: 300000},
{id: 6,name: "Neda",age: 26,isActive: true,role: "user",walletBalance: 4000000}
];

//1
for (let user of users){
    console.log(user)
}

//2
let activeUsers=users.filter(function(user) {return user.isActive})
console.table(activeUsers)

//3
let activeUsers2=users.filter(function(user) {return user.isActive && user.walletBalance>1000000})
console.table(activeUsers2)

//4
let findUser=users.find(function (user) {return user.id===4})
if (findUser){
    console.log("user found")
}
else{
    console.log("user not found")
}

//5
let users2=users.map(function (user){return{id:user.id,name:user.name,role:user.role}})
console.table(users2)

//6 
let sum=0
for (let i of activeUsers){  
    sum+=i.walletBalance   
}
console.log("active users walletBalance:"+sum)
console.log("active users count:"+activeUsers.length)

//7
for(let user of users){
if(user.walletBalance>3000000){
    console.log(user.name+" :VIP User")
}
else{
    console.log(user.name+" :Normal User")
}
}



//tamrin2
let transactions = [
{id: 101,userId: 1,amount: 500000,type: "deposit",status: "success"},
{id: 102,userId: 2,amount: 200000,type: "withdraw",status: "success"},
{id: 103,userId: 1,amount: 300000,type: "withdraw",status: "failed"},
{id: 104,userId: 3,amount: 900000,type: "deposit",status: "success"},
{id: 105,userId: 2,amount: 150000,type: "withdraw",status: "success"},
{id: 106,userId: 3,amount: 700000,type: "deposit",status: "pending"},
{id: 107,userId: 1,amount: 800000,type: "deposit",status: "success"}
];
//1
let successTran=transactions.filter(function(tran) {return tran.status==="success"})
console.table(successTran)

//2
let successTran2=transactions.filter(function(tran) {return tran.status==="success" && tran.amount>400000})
console.table(successTran2)

//3
let transaction2=transactions.map(function(tran) {return {id:tran.id,userId:tran.userId,amount:tran.amount}})
console.table(transaction2)

//4
console.log(transactions.find(function(tran) {return tran.userId===3}))

//5
let sum=0
for (let i of transactions){
    if(i.status==="success"){
        sum+=i.amount
    }
}console.log(sum)

//6
let totalDeposit=0
let totalWithdraw=0

for (let i of transactions){
    if (i.status==="success"){
    if(i.type==="deposit"){
        totalDeposit+=i.amount
    }
    else{
        totalWithdraw+=i.amount
    }
}
}
console.log("totalDeposit:"+totalDeposit)
console.log("totalWithdraw:"+totalWithdraw)

//7
for (let i of transactions){
    if(i.id===106){
        console.log("Pending Transaction Found")
        break
    }
}

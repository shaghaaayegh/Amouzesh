//promise

/*let paymentPromise=new Promise((resolve,reject)=>{
    let paymentSuccessful=true
    if (paymentSuccessful){
        resolve("payment successful")
    }
    else{
        reject("payment failed")
    }
})

paymentPromise
.then(result =>{console.log(result)})
.catch(error=>{console.log(error)})*/



/*function getUser(userId){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if (userId===1){
                resolve({
                    id:1,
                    username:"Ali",
                    balance:500000
                })
            }
            else{
                reject("user not found")
            }
        }, 2000);
    })
}

getUser(1)
.then(user=>{console.log(user)})
.catch(error =>{console.log(error)})
.finally(()=>{console.log("request completed")})*/



/*function checkBalance(balance){return new Promise((resolve,reject)=>{
    if (balance>=100000){
        resolve(
            "payment allowed"
        )}
        else{
            reject ("insufficient balance")     
    }
    })
}
checkBalance(50000)
.then(result=> {console.log(result)})
.catch(error=>{console.log(error)})
.finally(()=>{console.log("end")})*/



/*function getTransaction(transactionId){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(transactionId===101){
                resolve({id:101,amount:50000,status:"success"})
            }
            else{
                reject("transaction not found")
            }
        }, 2000);
    })
}

getTransaction(101)
.then(result =>{console.log(result)})
.catch(error=>{console.log(error)})*/


//mesal tartibe ejra
/*console.log("start")
setTimeout(() => {
    console.log("timer")   
}, 0);
Promise.resolve("promise").then(result=>{console.log("promise")})
console.log("end")*/



//promise chaining
/*
//1
console.log("start")
Promise.resolve(5)
.then (result=>{
    console.log(result)
    return result+5
})
.then  (result=>{console.log(result)})
console.log("end")


//2
let promise= Promise.resolve(10)
promise
.then (result=>{
    console.log(result)
    return result*2
})
.then(result=>{
    console.log(result)
    return result+5
})
.then(result=>{
    console.log(result)
})


//3
console.log("A")
Promise.resolve().then(()=>{
    console.log("B")
    setTimeout(() => {
        console.log("C")
    }, 0);
})
setTimeout(() => {
    console.log("D")
}, 0);
console.log("F")*/


//async function
/*async function sayHello(){
    return "hello"
}

let result=sayHello()
console.log(result)

sayHello().then(result=> {console.log(result)})*/



/*function getUser() {
    return new Promise((resolve) => {
    setTimeout(() => {
    resolve("User received");
    }, 2000);
});
}

async function showUser() {
let result = await getUser();

console.log(result);
}

showUser();*/


//async/await
/*function getUser(userId) {
    return new Promise((resolve,reject)=>{       
        setTimeout(() => {
            if (userId===1){
            resolve({
                id:userId,username:"ali"
            })}
            else{
                reject("user not found")
            }
        }, 1000);
    })
}

function getWallet(userId){
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve({
                userId:userId,balance:50000
            })
        }, 1000);
    })
}

async function showUser(){
    try{
        let user=await getUser(1)
        console.log(user)
        let wallet=await getWallet(user.id)
        console.log(wallet)

    }
    
    catch(error){
        console.log("Error:",error)
    }
}
showUser()*/



/*async function processPayment(){
    try{
        console.log("payment started")
    }
    catch(error){
        console.log("payment error:",error)
    }
    finally{
        console.log("payment process finished")
    }
}
processPayment()*/


//1
/*function getBalance(){
    return new Promise((resolve)=>{
        setTimeout(() => {
        resolve({balance:750000})
    }, 1000);})   
}

async function showBalance(){
    let balance= await getBalance()
    console.log(balance)
}

showBalance()*/


//2
/*function getTransaction(tranId){
    return new Promise((resolve,reject)=>{        
        setTimeout(() => {
            if (tranId===101){
            resolve({id:101,amount:50000,status:"success"})}        
        else{
            reject("transaction not found")
        }     
        }, 1000);    
                
    })
}

async function showTransaction(id){
    try{
        let transaction=await getTransaction(id)
        console.log(transaction)
    }
    catch(error){
        console.log("error:",error)
    }
}

showTransaction()*/




//3
function getUser() {
return new Promise(resolve => {

    setTimeout(() => {

        resolve({
            id: 1,
            username: "Sara"
        });

    }, 1000);

});
}

function getWallet(userId) {
return new Promise(resolve => {

    setTimeout(() => {

        resolve({
            userId: userId,
            balance: 900000
        });

    }, 2000);

});
}

async function getUserDashboard(){
    let user=await getUser()
    let balance=await getWallet(user.id)
    return{username:user.username,balance:balance.balance}
}
getUserDashboard()
.then(result=>{console.log(result)})

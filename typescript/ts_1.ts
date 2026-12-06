

/*let username:string="Ali"
let wallet:number=150000
let mobile :string="0912123456789"
let isActive :boolean=true
console.log(username,wallet,mobile,isActive)*/



/*function calculateTransferFee(amount:number,percent:number):number{
    let fee=amount*(percent/100)
    return fee
}
console.log(calculateTransferFee(100000,10))*/

/*
//ravesh1
function checkPayment(balance:number,amount:number):boolean{
    if(balance>=amount){
        return true
    }
    else
    {
        return false
    }
}

console.log(checkPayment(1000000,700000))
console.log(checkPayment(500000,700000))


//ravesh2
function checkPayment(balance:number,amount:number):boolean{
    return balance>=amount      
}

console.log(checkPayment(1000000,700000))
console.log(checkPayment(500000,700000))

//ravesh3
function checkPayment(balance:number,amount:number):boolean{
    return balance>=amount  ? true:false    
}

console.log(checkPayment(1000000,700000))
console.log(checkPayment(500000,700000))*/

//object type in typescript
/*let user:{id:number,username:string,balance:number}={id:1,username:"sara",balance:100000}
console.log(user)
type user={id:number,isActive:boolean}

let user1:user={id:2,isActive:true}
let user2:user={id:3,isActive:false}
console.log(user1)
*/


/*type user={id:number,username:string,balance:number,isActive:boolean}

function canTransfer(user:user,amount:number):boolean{
    if(user.isActive===false){
        return false
    }
    else{
        return true
    }
}

let sara:user={id:1,username:"sara",balance:60000,isActive:true}
console.log(canTransfer(sara,300000))*/




/*type User={id:number,username:string,phoneNumber:string,isActive:boolean}
function getUserName(user:user){
    return user.username
}
function getPhoneNumber(user:user){
    return user.phoneNumber
}

function checkAccount(user:user){
    return user.isActive
}

function sendNotification(user:user){
    return "notification send to:"+user.phoneNumber
}
let sara:user={id:1,username:"sara",phoneNumber:"0912123456789",isActive:true}
 
console.log(getUserName(sara))
console.log(getPhoneNumber(sara))
console.log(checkAccount(sara))
console.log(sendNotification(sara))*/


/*
//1
type Wallet={id:number,ownerid:number,balance:number,isBlocked:boolean}
let myWallet:wallet={id:1,ownerid:2,balance:125555,isBlocked:false}
console.log(myWallet)*/

/*
//2
type Wallet={id:number,ownerid:number,balance:number,isBlocked:boolean}

function canPay(wallet:wallet,amount:number){
    if(wallet.isBlocked){
        return false
    }
    if (amount>wallet.balance){
        return false
    }
    else {
        return true
    }
}
let myWallet:wallet={id:1,ownerid:2,balance:125555,isBlocked:true}
console.log(canPay(myWallet,10000000))
*/


//3
/*type Payment={id:number,userid:number,amount:number,status:string}
let payment1:payment={id:10,userid:11,amount:100000,status:"success"}
function getPaymentInfo(payment:payment):string{
    
    return "paymentid:"+payment.id+" ,status:"+payment.status
}
console.log(getPaymentInfo(payment1))*/


//optional property
/*
//1
type User={id:number,userName:string,phoneNumber:string,email?:string,age?:number}
let user1:user={id:1,userName:"shaghayegh",phoneNumber:"09101234567",email:"shaghayegh@gmail.com",age:33}
let user2:user={id:1,userName:"Sara",phoneNumber:"09121234567"}
console.log(user1)
console.log(user2)

//2
type User={id:number,username:string,phoneNumber:string,email?:string}
function showUserEmail(user:user):string{
    if(user.email!=undefined){
        return user.email
    }
    return "email not found"
}

let user1={id:1,username:"Sara",phoneNumber:"09121234567",email:"sara@gmail.com"}
let user2={id:2,username:"Ali",phoneNumber:"09121234789",email:"Ali@gmail.com"}
console.log(showUserEmail(user1))
console.log(showUserEmail(user2))


//3
type Payment={id:number,amount:number,status:string,trackingCode?:string}
function getPaymentInfo(payment:payment):string{
    if (payment.trackingCode!==undefined)
    {
            return payment.trackingCode
    }
    return "payment not registered"
}

let payment1:payment={id:101,amount:10000,status:"sucess",trackingCode:"ab45541h"}
let payment2:payment={id:102,amount:20000,status:"failed"}
console.log(getPaymentInfo(payment1))
console.log(getPaymentInfo(payment2))*/



//interface
/*interface User{id:number,userName:string,balance:number,isActive:boolean}
function canTransfer(user:User,amount:number):boolean{
    if (user.isActive===false){
        return false
    }
    if (user.balance<amount){
        return false
    }
    return true
}
let sara={id:1,userName:"sara",balance:500000,isActive:true}
console.log(canTransfer(sara,4110020))


//1
interface Wallet{id:number,ownerid:number,balance:number,isBlocked:boolean}
let myWallet:Wallet={id:1,ownerid:2,balance:100000,isBlocked:true}
console.log(myWallet)


//2
interface User {id:number,userName:string,phoneNumber:string}
interface Admin extends User{role:string,accessLevel:number}
let admin1:Admin={id:1,userName:"shaghayegh",phoneNumber:"0912345612",role:"Admin",accessLevel:2}
console.log(admin1)

//3
interface Payment{id:number,userid:number,amount:number,status:string,trackingCode?:string}
function getPaymentInfo(payment:Payment){
    if(payment.trackingCode!==undefined){
        return "id:"+payment.id+",trackingCode:"+payment.trackingCode
    }
    
        return "id:"+payment.id+",trackingCode not available"
    
}
let payment1:Payment={id:101,userid:1,amount:201000,status:"success",trackingCode:"as1245k"}
console.log(getPaymentInfo(payment1))*/



/*type PaymentStatus="pending"|"successful"|"failed"
interface Payment{id:number,amount:number,status:PaymentStatus}
let payment1:Payment={id:101,amount:10000,status:"successful"}
let payment2:Payment={id:102,amount:20000,status:"failed"}
function showPaymentStatus(status:PaymentStatus):string{
    if (status==="pending"){
        return "payment is waiting"
    }
    if (status==="successful"){
        return "payment completed"
    }
    return "payment failed"
}

console.log(showPaymentStatus("pending"))*/


/*interface Wallet{id:number,ownerid:number,balance:number,isBlocked:boolean}
let myWallet:Wallet={id:1,ownerid:2,balance:100000,isBlocked:true}
function getWalletStatus(wallet:Wallet):string{
    if(wallet.isBlocked===true){
        return("blocked")
    }
    return ("Active")
}
console.log(getWalletStatus(myWallet))*/

/*
type TransactionStatus="pending"|"successful"|"failed"
interface Transaction {id:number,amount:number,status:TransactionStatus}
let transaction1={id:1,amount:100000,status:"successful"}
*/

/*
interface User {id:number,userName:string,phoneNumber:string}
interface Merchant extends User{shopName:string,isVerified:boolean}
interface Admin extends User{role:string,accessLevel:number}
function getAccountInfo(user:User):string{
    return "id:"+user.id+"user name:"+user.userName   
}
let user1:User={id:101,userName:"shaghayegh",phoneNumber:"09123456789"}
let admin1:Admin={id:102,userName:"ali",phoneNumber:"09123456789",role:"admin",accessLevel:1}
let Merchant1:Merchant={id:103,userName:"reza",phoneNumber:"09123456789",shopName:"shop",isVerified:true}

console.log(getAccountInfo(user1))
console.log(getAccountInfo(admin1))
console.log(getAccountInfo(Merchant1))*/


//typeof
//console.log(typeof("sara"))

/*function formatUserId(id:string|number):string{
    if(typeof id==="number"){
        return "id:"+id
    }
    return "id:"+id.toUpperCase()
}
console.log(formatUserId(1023))
console.log(formatUserId("shaghayegh"))*/


/*
//1-shenaseh hesab
type AccountId=number|string
let accountId1:AccountId=100
let accountId2:AccountId="shaghayegh"
console.log(accountId1)
console.log(accountId2)


//2-vaziyate sefaresh
type OrderStatus ="created"|"processing"|"delivered"|"cancled"
interface Order{id:number,userId:number,status:OrderStatus}
let order1:Order={id:1,userId:2,status:"cancled"}
console.log(order1)

//3-namayesh shenaseh tarakonesh
function formatTransactionId(tran:string|number):string{
    if(typeof tran ==="number"){
        return "-TX"+tran
    }
    return "-TX"+tran.toUpperCase()
}
console.log(formatTransactionId(10231))
console.log(formatTransactionId("shaghayegh"))*/







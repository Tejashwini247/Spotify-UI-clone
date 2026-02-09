class Payment{
    pay (){
        return "Processing payment....."
    
    }
}
class CardPayment extends Payment{
    pay(){
        return "Paid using Card";

    }
}
class UpiPayment extends Payment{
    pay(){
    return "Paid using UPI";
  }
}
class WalletPayment extends Payment{
    pay(){
        return "Paid using Wallet";
 }
}
class CashPayment extends Payment{
    pay(){
        return "Paid using Cash";
 }
}

let payment=new Payment();
let card= new CardPayment();
let upi=new UpiPayment();
let wallet=new WalletPayment();
let cash=new CashPayment();

console.log(payment.pay());
console.log(card.pay());
console.log(upi.pay());
console.log(wallet.pay());
console.log(cash.pay());

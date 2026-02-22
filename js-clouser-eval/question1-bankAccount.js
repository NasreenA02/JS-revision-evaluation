function createBankAccount(){
    let balance = 0;
    const transactions =[];
    return {
        deposite(amount) {
            if(amount<= 0) return "Error deposite must be positive";
            balance += amount;
            transactions.push({ type: "deposite", amount, date: new Date()});
            return balance;
        },
        withdraw(amount) {
            if(amount<= 0) return "Error deposite must be positive";
            if(amount>balance) return "Error suficient funds";
            balance -= amount;
            transactions.push({type: "withdraw", amount, date: new Date()});
            return balance;
        },
        get transactions(){
            return[...transactions];
        },
        get balance() {
            return balance;
        }
    };
}
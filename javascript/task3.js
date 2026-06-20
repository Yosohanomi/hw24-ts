"use strict";
// Liskov Substitution Principle
// 4️⃣ Рахунки:
// Базовий клас Account має метод withdraw().
// Для типу SavingsAccount потрібно обмеження (не можна перевищувати ліміт).
// Як зробити, щоб при використанні Account замість SavingsAccount програма не ламалася?
/*
class AccountBad {
  balance: number = 1000;
  withdraw(amount: number) { this.balance -= amount; }
}
class SavingsAccountBad extends AccountBad {
  withdraw(amount: number) {
    if (amount > this.balance) throw new Error("Not enough funds"); // ❌ зміна очікуваної поведінки
    this.balance -= amount;
  }
}
*/ 

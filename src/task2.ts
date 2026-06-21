//  Open/Closed Principle (Відкритість/закритість)
// 3️⃣ Розрахунок податків:
// Клас TaxCalculator перевіряє тип компанії і рахує податки по-різному.
// Впровадь поліморфізм так, щоб нові види компаній можна було додавати окремо.

/*
class TaxCalculatorBad {
  calculate(companyType: string, amount: number) {
    if (companyType === "small") {
      return amount * 0.1;
    } else if (companyType === "corporation") {
      return amount * 0.2;
    } else if (companyType === "nonprofit") {
      return 0;
    } else {
      throw new Error("Unknown company type");
    }
  }
}
*/

interface ITaxCalculator {
  calculate(amount: number):number
}

class SmallCompany implements ITaxCalculator {
  calculate(amount: number): number {
    return amount * 0.1;
  }
}

class CorporationCompany implements ITaxCalculator {
  calculate(amount: number): number {
    return amount * 0.2;
  }
}
class NonprofitCompany implements ITaxCalculator {
  calculate(amount: number): number {
    return 0;
  }
}

class UnknownCompany implements ITaxCalculator {
  calculate(amount: number): number {
    throw new Error("Unknown company type");
  }
}

class TaxCalculator {
  constructor(
    private companyPayment:ITaxCalculator
  ) {}

  taxPay (amount:number) {
    this.companyPayment.calculate(amount)
  }
}
//  Single Responsibility Principle
// 2️⃣ Збереження та валідація:
// Є клас UserManager, який одночасно перевіряє валідність email і зберігає користувачів у базу.
// Виділи перевірку в окремий клас-валідатор.
// ❌ Неправильна реалізація — перевірка email і збереження у базу в одному класі
// class UserManagerBad {
//   saveUser(email: string) {
//     if (!email.includes("@") || !email.includes(".")) {
//       console.log("Invalid email format!");
//       return;
//     }
//     console.log(`Saving user with email: ${email} to database...`);
//   }
// }

class Validator {
    saveUser(email: string) {
            if (!email.includes("@") || !email.includes(".")) {
              console.log("Invalid email format!");
              return;
            }
            console.log(`Saving user with email: ${email} to database...`);
          }
}

class UserManager {
    constructor (
        private validator:Validator
    ){}

    userAdd () :void {
        this.validator.saveUser("sobaka@gmail.com")
    }
}
// Реалізація інтерфейсів (implements) у TypeScript
//.Інтерфейс для джерел даних погоди
// Створи інтерфейс WeatherProvider з методом getTemperature(city: string): number.
// Реалізуй класи ApiWeatherProvider (повертає випадкову температуру) та MockWeatherProvider (повертає
// фіксоване значення).
function getRandomInt(min:number, max:number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
interface IWeatherProvider {
    getTemperature(city: string): number | void
}
class ApiWeatherProvider implements IWeatherProvider {
    getTemperature(city: string): number | void {
        if (city === "Bila Tserkva") {
            getRandomInt(26, 30)
        } else if (city === "Kyiv") {
            getRandomInt(28, 31)
        } else {
            console.log("Unknown ciry");
        }
    }
}
class MockWeatherProvider implements IWeatherProvider {
    getTemperature(city: string): number | void {
        if (city === "Bila Tserkva") {
            return 28
        } else if (city === "Kyiv") {
            return 30
        } else {
            console.log("Unknown ciry");
        }
    }
}
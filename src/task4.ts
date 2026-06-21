// Абстрактні класи та члени в TypeScript
// Онлайн навчання
// Абстрактний клас Course має:
// •title: string;
// •абстрактні методи getDuration() і
// calculateProgress();
// •звичайний метод info().
// Підкласи:
// •VideoCourse (розрахунок за кількістю відео),
// •TextCourse (розрахунок за кількістю сторінок).
// Сенсорна система

abstract class Course {
    constructor(
        public title:string
    ) {
        
    }

    abstract  getDuration():number

    abstract calculateProgress():number

    info() {
        console.log(`Курс: ${this.title}`);
        console.log(`Тривалість: ${this.getDuration()} хв`);
        console.log(`Прогрес: ${this.calculateProgress()}%`);
    }
}


class VideoCourse extends Course {
    constructor(
        title: string,
        public totalVideos: number,
        public watchedVideos: number,
        public courseDuration:number
    ){super(title);}
    getDuration(): number {
        return this.courseDuration
    }
    calculateProgress(): number {
        return Math.round((this.watchedVideos / this.totalVideos) * 100);
    }
}

class TextCourse extends Course {
    constructor(
        title: string,
        public totalPages: number,
        public readPages: number,
        public courseDuration:number
    ){super(title);}
    getDuration(): number {
        return this.courseDuration
    }
    calculateProgress(): number {
        return Math.round((this.readPages / this.totalPages) * 100);
    }
}
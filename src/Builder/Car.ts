export class Car {
    private model: string;
    private color: string;
    private year: number;

    constructor(model: string, color: string, year: number) {
        this.model = model;
        this.color = color;
        this.year = year;
    }
}

export class CarBuilder {
    private model: string = '';
    private color: string = '';
    private year: number = 0;

    setModel(model: string): CarBuilder {
        this.model = model;
        return this;
    }

    setColor(color: string): CarBuilder {
        this.color = color;
        return this;
    }

    setYear(year: number): CarBuilder {
        this.year = year;
        return this;
    }
    build(): Car {
        return new Car(this.model, this.color, this.year);
    }
}

export class Director {
    CreateLambo(builder: CarBuilder): Car {
        return builder
            .setModel('Lambo')
            .setColor('yellow')
            .setYear(1990)
            .build();
    }

    CreateFerrari(builder: CarBuilder): Car {
        return builder
            .setModel('Ferrari')
            .setColor('Red')
            .setYear(1990)
            .build();
    }
}

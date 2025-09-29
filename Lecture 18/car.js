export class Car {
    constructor(name, model, price) {
        this.n = name;
        this.m = model;
        this.p = price;
    }

    run() {
        console.log("Car Is Running Now");
    }

    stop() {
        console.log("Car Is Stopped");
    }
}
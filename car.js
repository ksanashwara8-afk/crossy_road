const r = require("raylib");
const geometry = require("./geometry");

const create = function (rect, velocity, color, direction) {
    return { rect, velocity, color, direction };
};

const createRandom = function (y, config, screen) {
    const width = geometry.getRandomValue(config.width);
    const direction = Math.random() < 0.5 ? 1 : -1;

    const x = direction === 1 ? -width : screen.WIDTH;
    const velocity = geometry.getRandomValue(config.velocity) * direction;

    return create(
        { x, y, width, height: config.height },
        { x: velocity, y: 0 },
        r.RED,
        direction,
    );
};

const createArray = function (config, screen) {
    const cars = [];

    for (let i = 0; i < 5; i++) {
        const y = 65 + i * 35;
        cars.push(createRandom(y, config, screen));
    }

    return cars;
};

const drawCar = function (car) {
    const { rect, color } = car;

    r.DrawRectangle(
        rect.x + rect.width * 0.25,
        rect.y,
        rect.width * 0.5,
        15,
        color,
    );
    r.DrawRectangle(
        rect.x + rect.width * 0.3,
        rect.y + 3,
        rect.width * 0.4,
        8,
        r.SKYBLUE,
    );
    r.DrawRectangle(rect.x, rect.y + 10, rect.width, 20, color);
    r.DrawCircle(rect.x + rect.width * 0.25, rect.y + 28, 4, r.BLACK);
    r.DrawCircle(rect.x + rect.width * 0.75, rect.y + 28, 4, r.BLACK);
};

const draw = function (cars) {
    for (const car of cars) {
        drawCar(car);
    }
};

const update = function (cars, screen, dt) {
    for (const car of cars) {
        car.rect.x += car.velocity.x * dt;

        if (car.rect.x > screen.WIDTH) {
            car.rect.x = -car.rect.width;
        }
        if (car.rect.x + car.rect.width < 0) {
            car.rect.x = screen.WIDTH;
        }
    }
};

module.exports = {
    createArray,
    draw,
    update,
};

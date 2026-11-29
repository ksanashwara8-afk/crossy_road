const r = require("raylib");
const geometry = require("./geometry");

const create = function (rect, velocity, color) {
    return { rect, velocity, color };
};

const createRandom = function (y, config, screen) {
    const width = geometry.getRandomValue(config.width);
    const x = geometry.getRandomValue({ min: 0, max: screen.WIDTH });

    return create(
        { x, y, width, height: 30 },
        { x: config.velocity.x, y: 0 },
        r.RED,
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

const draw = function (cars) {
    for (const { rect, color } of cars) {
        r.DrawRectangleRec(rect, color);
    }
};

const update = function (cars, screen, dt) {
    for (const car of cars) {
        car.rect.x += car.velocity.x * dt;

        if (car.rect.x > screen.WIDTH) {
            car.rect.x = -car.rect.width;
        }
    }
};

module.exports = {
    createArray,
    draw,
    update,
};

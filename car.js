const r = require("raylib");
const geometry = require("./geometry");

const create = function (rect, velocity, color, direction) {
    return { rect, velocity, color, direction };
};

const createRandom = function (y, config, screen, difficulty = 1, direction) {
    const width = geometry.getRandomValue(config.width);

    direction = direction ?? (Math.random() < 0.5 ? 1 : -1);

    const x = direction === 1 ? -width : screen.WIDTH;

    const speed = geometry.getRandomValue(config.velocity) * difficulty;

    return create(
        {
            x,
            y: y + 10,
            width,
            height: config.height,
        },
        {
            x: speed * direction,
            y: 0,
        },
        r.RED,
        direction,
    );
};

const createForLane = function (lane, config, screen, difficulty = 1) {
    if (lane.type !== "road") {
        return [];
    }
    const cars = [];

    cars.push(createRandom(lane.y, config, screen, difficulty, 1));
    cars.push(createRandom(lane.y + 50, config, screen, difficulty, -1));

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

const update = function (cars, screen, dt, difficulty = 1) {
    for (const car of cars) {
        car.rect.x += car.velocity.x * difficulty * dt;

        if (car.rect.x > screen.WIDTH) {
            car.rect.x = -car.rect.width;
        }

        if (car.rect.x + car.rect.width < 0) {
            car.rect.x = screen.WIDTH;
        }
    }
};

module.exports = {
    createForLane,
    draw,
    update,
};

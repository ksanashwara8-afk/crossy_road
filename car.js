const r = require("raylib");
const geometry = require("./geometry");

const create = function (rect, velocity, color) {
    let position = { ...rect };

    const draw = function () {
        r.DrawRectangle(
            position.x + position.width * 0.25,
            position.y,
            position.width * 0.5,
            15,
            color,
        );

        r.DrawRectangle(
            position.x + position.width * 0.3,
            position.y + 3,
            position.width * 0.4,
            8,
            r.SKYBLUE,
        );

        r.DrawRectangle(position.x, position.y + 10, position.width, 20, color);

        r.DrawCircle(
            position.x + position.width * 0.25,
            position.y + 28,
            4,
            r.BLACK,
        );

        r.DrawCircle(
            position.x + position.width * 0.75,
            position.y + 28,
            4,
            r.BLACK,
        );
    };

    const update = function (screen, dt) {
        position.x += velocity.x * dt;

        if (position.x > screen.WIDTH) {
            position.x = -position.width;
        }

        if (position.x + position.width < 0) {
            position.x = screen.WIDTH;
        }
    };

    const getRect = () => ({ ...position });

    return { draw, update, getRect };
};

const createRandom = function (y, config, screen) {
    const width = geometry.getRandomValue(config.width);
    const direction = Math.random() < 0.5 ? 1 : -1;

    const x = direction === 1 ? -width : screen.WIDTH;

    const velocity = {
        x: geometry.getRandomValue(config.velocity) * direction,
        y: 0,
    };

    return create(
        { x, y, width, height: config.height },
        velocity,
        r.RED,
        direction,
    );
};

const createArray = function (config, screen, startY = 65, count = 5) {
    const cars = [];

    for (let i = 0; i < count; i++) {
        const y = startY + i * 35;
        cars.push(createRandom(y, config, screen));
    }

    const draw = function () {
        for (const car of cars) {
            car.draw();
        }
    };

    const update = function (screen, dt) {
        for (const car of cars) {
            car.update(screen, dt);
        }
    };

    const getRects = function () {
        return cars.map((car) => car.getRect());
    };

    return { draw, update, getRects };
};

module.exports = {
    createArray,
};

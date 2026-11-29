const r = require("raylib");

const create = function (rect, velocity, color) {
    return {
        rect: { ...rect },
        velocity: { ...velocity },
        color,
    };
};

const draw = function ({ rect, color }) {
    const x = rect.x;
    const y = rect.y;
    r.DrawEllipse(x + 15, y + 19, 13, 11, color);
    r.DrawCircle(x + 15, y + 8, 9, color);

    r.DrawCircle(x + 12, y, 3, r.RED);
    r.DrawCircle(x + 17, y, 3, r.RED);

    r.DrawCircle(x + 19, y + 6, 2, r.BLACK);

    r.DrawLineEx(
        { x: x + 11, y: y + 27 },
        { x: x + 11, y: y + 30 },
        5,
        r.ORANGE,
    );
    r.DrawLineEx(
        { x: x + 20, y: y + 27 },
        { x: x + 20, y: y + 30 },
        5,
        r.ORANGE,
    );
};

const move = function (player, dx, dy) {
    player.rect.x += dx;
    player.rect.y += dy;
};

const resetPosition = function (rect, screen) {
    if (rect.x < 0) rect.x = 0;
    if (rect.x + rect.width > screen.WIDTH) {
        rect.x = screen.WIDTH - rect.width;
    }

    if (rect.y < 0) rect.y = 0;
    if (rect.y + rect.height > screen.HEIGHT) {
        rect.y = screen.HEIGHT - rect.height;
    }
};

const update = function (player, screen) {
    const { rect } = player;
    const speed = 10;

    if (r.IsKeyPressed(r.KEY_UP)) {
        move(player, 0, -speed);
    }
    if (r.IsKeyPressed(r.KEY_DOWN)) {
        move(player, 0, speed);
    }
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        move(player, -speed, 0);
    }
    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        move(player, speed, 0);
    }

    resetPosition(rect, screen);
};

module.exports = {
    create,
    draw,
    update,
};

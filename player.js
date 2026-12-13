const r = require("raylib");

const create = function (rect, velocity, color) {
    return {
        rect: { ...rect },
        velocity,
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
    if (rect.x < 0) {
        rect.x = 0;
    }

    if (rect.x + rect.width > screen.WIDTH) {
        rect.x = screen.WIDTH - rect.width;
    }

    if (rect.y > 400) {
        rect.y = 400;
    }
};

const update = function (player, screen) {
    const { rect } = player;

    const horizontalStep = 20;
    const verticalStep = 40;

    if (r.IsKeyPressed(r.KEY_UP)) {
        move(player, 0, -verticalStep);
    }

    if (r.IsKeyPressed(r.KEY_DOWN)) {
        move(player, 0, verticalStep);
    }

    if (r.IsKeyPressed(r.KEY_LEFT)) {
        move(player, -horizontalStep, 0);
    }

    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        move(player, horizontalStep, 0);
    }

    resetPosition(rect, screen);
};

module.exports = {
    create,
    draw,
    update,
};

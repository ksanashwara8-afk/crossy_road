const r = require("raylib");

const create = function (rect, velocity, color) {
    let position = { ...rect };

    const draw = function () {
        const x = position.x;
        const y = position.y;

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

    const move = function (dx, dy) {
        position.x += dx;
        position.y += dy;
    };

    const resetPosition = function (screen) {
        if (rect.x < 0) rect.x = 0;

        if (rect.x + rect.width > screen.WIDTH) {
            rect.x = screen.WIDTH - rect.width;
        }
    };

    const update = function (screen) {
        if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyDown(r.KEY_UP || r.KEY_SPACE)) {
            move(0, -velocity);
        }

        if (r.IsKeyPressed(r.KEY_DOWN)) {
            move(0, velocity);
        }

        resetPosition(screen);
    };

    const getY = () => position.y;

    const reset = () => {
        position = { ...rect };
    };

    const getRect = () => ({ ...position });

    return { draw, update, getY, getRect, reset };
};

module.exports = { create };

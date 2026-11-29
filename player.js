const r = require("raylib");

const create = function (rect, velocity, color) {
    return {
        rect: { ...rect },
        velocity: { ...velocity },
        color,
    };
};

const draw = function ({ rect, color }) {
    r.DrawRectangleRec(rect, color);
};

const move = function (player, dx, dy) {
    player.rect.x += dx;
    player.rect.y += dy;
};

const update = function (player, screen) {
    const { rect } = player;

    const speed = 40;

    if (r.IsKeyPressed(r.KEY_UP) || r.IsKeyPressed(r.KEY_W)) {
        move(player, 0, -speed);
    }
    if (r.IsKeyPressed(r.KEY_DOWN) || r.IsKeyPressed(r.KEY_S)) {
        move(player, 0, speed);
    }
    if (r.IsKeyPressed(r.KEY_LEFT) || r.IsKeyPressed(r.KEY_A)) {
        move(player, -speed, 0);
    }
    if (r.IsKeyPressed(r.KEY_RIGHT) || r.IsKeyPressed(r.KEY_D)) {
        move(player, speed, 0);
    }

    if (rect.x < 0) rect.x = 0;
    if (rect.x + rect.width > screen.WIDTH) {
        rect.x = screen.WIDTH - rect.width;
    }

    if (rect.y < 0) rect.y = 0;
    if (rect.y + rect.height > screen.HEIGHT) {
        rect.y = screen.HEIGHT - rect.height;
    }
};

module.exports = {
    create,
    draw,
    update,
};

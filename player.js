const r = require("raylib");

// const create = (rect, jumpVelocity, velocity, isJumping, color) => {
//     return {
//         rect: { ...rect },
//         jumpVelocity: { x: 0, y: -jumpVelocity },
//         velocity: { x: 0, y: velocity },
//         isJumping,
//         color,
//     };
// };

// const draw = ({ rect, color }) => {
//     r.DrawRectangleRec(rect, color);
// };

// const reset = (dino, groundLevel) => {
//     const { velocity, rect } = dino;

//     rect.y = groundLevel - rect.height;
//     velocity.x = 0;
//     velocity.y = 0;

//     dino.isJumping = false;
// };

// const jump = (dino) => {
//     const { velocity, jumpVelocity } = dino;

//     if (dino.isJumping) return;

//     velocity.y = jumpVelocity.y;
//     dino.isJumping = true;
// };

// const updatePos = (dino, gravity, groundLevel, dt) => {
//     const { rect, velocity } = dino;

//     velocity.x += gravity.x * dt;
//     velocity.y += gravity.y * dt;

//     rect.x += velocity.x * dt;
//     rect.y += velocity.y * dt;

//     if (rect.y + rect.height > groundLevel) {
//         reset(dino, groundLevel);
//     }
// };

// const update = (isTriggered, dino, gravity, groundLevel, dt) => {
//     if (isTriggered) {
//         jump(dino);
//     }
//     updatePos(dino, gravity, groundLevel, dt);
// };

// module.exports = {
//     create,
//     draw,
//     update,
// };

const create = function (pl, rect, velocity, color) {
    return {
        pl,
        rect: { ...rect },
        velocity,
        color,
    };
};

const draw = function ({ pl, rect, color }) {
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
    // r.DrawTexture(pl, rect.x, rect.y, color);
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
    const { rect, velocity } = player;

    if (r.IsKeyPressed(r.KEY_UP)) {
        move(player, 0, -velocity);
    }
    if (r.IsKeyPressed(r.KEY_DOWN)) {
        move(player, 0, velocity);
    }
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        move(player, -velocity, 0);
    }
    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        move(player, velocity, 0);
    }

    resetPosition(rect, screen);
};

module.exports = {
    create,
    draw,
    update,
};

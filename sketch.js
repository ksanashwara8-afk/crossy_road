const r = require("raylib");
const p = require("./player");
const c = require("./car");
const road = require("./road");
const geometry = require("./geometry");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const screen = {
        WIDTH: 800,
        HEIGHT: 500,
        FPS: 60,
        TITLE: "Crossy Road",
    };

    const playerRect = {
        x: 380,
        y: 430,
        width: 30,
        height: 30,
    };

    const player = p.create(playerRect, { x: 0, y: 0 }, r.GREEN);

    const roadArea = road.create(0, 50, screen.WIDTH, 200, r.DARKGRAY);

    const carConfig = {
        width: { min: 40, max: 70 },
        velocity: { x: 180, y: 0 },
    };

    const cars = c.createArray(carConfig, screen);

    const isGameOver = false;
    const score = 0;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    return {
        screen,
        player,
        roadArea,
        cars,
        carConfig,
        isGameOver,
        score,
    };
};

const update = function (world) {
    const { player, cars, screen, carConfig } = world;
    const oldY = player.rect.y;
    const dt = r.GetFrameTime();

    if (world.isGameOver) {
        if (r.IsKeyPressed(r.KEY_R)) {
            world.player.rect.x = 380;
            world.player.rect.y = 430;
            world.score = 0;
            world.isGameOver = false;
        }
        return;
    }

    p.update(player, screen);

    if (player.rect.y < oldY) {
        world.score++;
    }

    c.update(cars, carConfig, screen, dt);

    world.isGameOver = geometry.isColliding(player, cars);
};

const draw = function (world) {
    const { player, roadArea, cars, score, isGameOver } = world;

    r.BeginDrawing();

    r.ClearBackground(r.LIME);

    road.draw(roadArea);

    c.draw(cars);

    p.draw(player);

    r.DrawText(`Score: ${score}`, 20, 20, 25, r.BLACK);

    if (isGameOver) {
        r.DrawText("GAME OVER", 280, 250, 40, r.RED);

        r.DrawText("Press R to Restart", 290, 300, 20, r.BLACK);
    }

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

const r = require("raylib");
const p = require("./player");
const c = require("./car");
const road = require("./road");
const geometry = require("./geometry");

const createGame = function () {
    const screen = {
        WIDTH: 800,
        HEIGHT: 500,
        FPS: 60,
        TITLE: "Crossy Road",
    };

    const player = p.create(
        { x: 380, y: 430, width: 30, height: 30 },
        1.5,
        r.WHITE,
    );

    const carConfig = {
        height: 30,
        width: { min: 40, max: 70 },
        velocity: { min: 100, max: 300 },
    };

    const camera = {
        offset: { x: screen.WIDTH / 2, y: screen.HEIGHT / 2 },
        target: { x: 400, y: 445 },
        rotation: 0,
        zoom: 1,
    };

    let segments = [];
    let nextY = 400;
    let traffic = [];

    let isGameOver = false;
    let score = 0;
    let highestY = 430;

    const generateSegment = function (y) {
        const segment = road.createSegment(y, screen);

        segments.push(segment);

        if (segment.isRoad) {
            const cars = c.createArray(carConfig, screen, y + 20, 2);

            traffic.push(cars);
        }
    };

    const generateWorld = function () {
        const topY = camera.target.y - screen.HEIGHT / 2 - 300;

        while (nextY > topY) {
            generateSegment(nextY);
            nextY -= 100;
        }
    };

    const resetWorld = function () {
        segments = [];
        traffic = [];

        nextY = 400;

        isGameOver = false;
        score = 0;
        highestY = 430;

        player.reset();

        camera.target.x = 400;
        camera.target.y = 445;

        generateWorld();
    };

    const setup = function () {
        r.SetTraceLogLevel(r.LOG_NONE);

        r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);

        r.SetTargetFPS(screen.FPS);

        generateWorld();
    };

    const running = function () {
        return !r.WindowShouldClose();
    };

    const update = function () {
        if (isGameOver) {
            if (r.IsKeyPressed(r.KEY_R)) resetWorld();
            return;
        }

        const dt = r.GetFrameTime();

        player.update(screen);

        camera.target.y = player.getY() + 15;

        generateWorld();

        for (const group of traffic) {
            group.update(screen, dt);
        }

        const currentY = player.getY();

        if (currentY < highestY) {
            highestY = currentY;
            score = Math.floor((430 - highestY) / 100);
        }

        isGameOver = geometry.isColliding(player, traffic);
    };

    const draw = function () {
        r.BeginDrawing();

        r.ClearBackground(r.SKYBLUE);

        r.BeginMode2D(camera);

        for (const segment of segments) {
            road.drawSegment(segment, screen);
        }

        for (const group of traffic) {
            group.draw();
        }
        player.draw();

        r.EndMode2D();

        r.DrawText(`Score: ${score}`, 20, 20, 25, r.BLACK);

        if (isGameOver) {
            r.DrawText("GAME OVER", 280, 250, 40, r.BLACK);

            r.DrawText("Press R to Restart", 290, 300, 20, r.BLACK);
        }

        r.EndDrawing();
    };

    const teardown = function () {
        r.CloseWindow();
    };

    return { setup, running, update, draw, teardown };
};

module.exports = {
    createGame,
};

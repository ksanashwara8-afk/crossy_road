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

    const carConfig = {
        height: 30,
        width: { min: 40, max: 70 },
        velocity: { min: 100, max: 300 },
    };

    const playerRect = {
        x: 380,
        y: 370,
        width: 30,
        height: 30,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(screen.FPS);

    const player = p.create(playerRect, 20, r.WHITE);
    const lanes = road.createInitialLanes(screen);

    let cars = [];
    for (const lane of lanes) {
        cars.push(...c.createForLane(lane, carConfig, screen));
    }

    const camera = {
        offset: {
            x: screen.WIDTH / 2,
            y: screen.HEIGHT / 2,
        },

        target: {
            x: player.rect.x + 15,
            y: player.rect.y + 15,
        },

        rotation: 0,
        zoom: 1,
    };

    return {
        screen,
        player,
        lanes,
        cars,
        carConfig,
        camera,
        score: 0,
        isGameOver: false,
        difficulty: 1,
    };
};

const generateWorld = function (world) {
    const { lanes, screen, carConfig } = world;

    while (true) {
        const lastLane = lanes.reduce(
            (highest, lane) => (lane.y < highest.y ? lane : highest),
            lanes[0],
        );

        if (lastLane.y <= world.player.rect.y - screen.HEIGHT * 2) {
            break;
        }

        const newLane = road.createNextLane(lastLane.y, screen);

        lanes.push(newLane);

        world.cars.push(
            ...c.createForLane(newLane, carConfig, screen, world.difficulty),
        );
    }
};

const cleanupWorld = function (world) {
    const cleanupLimit = world.player.rect.y + world.screen.HEIGHT * 2;

    world.lanes = world.lanes.filter((lane) => lane.y < cleanupLimit);

    const validLanes = new Set(
        world.lanes
            .filter((lane) => lane.type === "road")
            .map((lane) => lane.y),
    );

    world.cars = world.cars.filter((car) => {
        const laneY =
            Math.floor((car.rect.y - 10) / road.LANE_HEIGHT) * road.LANE_HEIGHT;

        return validLanes.has(laneY);
    });
};

const update = function (world) {
    const { player, screen, camera } = world;

    const dt = r.GetFrameTime();
    const oldY = player.rect.y;

    if (world.isGameOver) {
        if (r.IsKeyPressed(r.KEY_R)) {
            world.player.rect.x = 380;
            world.player.rect.y = 430;

            world.score = 0;
            world.difficulty = 1;
            world.isGameOver = false;

            world.lanes = road.createInitialLanes(screen);
            world.cars = [];

            for (const lane of world.lanes) {
                world.cars.push(
                    ...c.createForLane(lane, world.carConfig, screen),
                );
            }

            camera.target.x = 395;
            camera.target.y = 445;
        }
        return;
    }

    p.update(player, screen);
    if (player.rect.y < oldY) {
        world.score++;
    }

    world.difficulty = Math.min(1 + Math.floor(world.score / 10) * 0.15, 3);

    c.update(world.cars, world.screen, dt, world.difficulty);

    const targetX = player.rect.x + player.rect.width / 2;
    const targetY = player.rect.y + player.rect.height / 2;

    const smoothness = 5;
    const factor = 1 - Math.exp(-smoothness * dt);

    camera.target.x += (targetX - camera.target.x) * factor;

    camera.target.y += (targetY - camera.target.y) * factor;

    generateWorld(world);
    cleanupWorld(world);

    world.isGameOver = geometry.isColliding(player, world.cars);
};

const draw = function (world) {
    const { player, lanes, cars, score, difficulty, isGameOver, camera } =
        world;

    r.BeginDrawing();
    r.ClearBackground(r.SKYBLUE);

    r.BeginMode2D(camera);

    road.draw(lanes);
    c.draw(cars);
    p.draw(player);

    r.EndMode2D();

    r.DrawText(`Score: ${score}`, 20, 20, 25, r.BLACK);

    r.DrawText(`Difficulty: ${difficulty.toFixed(2)}x`, 20, 50, 20, r.BLACK);

    if (isGameOver) {
        r.DrawRectangle(150, 180, 500, 150, r.RAYWHITE);

        r.DrawText("GAME OVER", 280, 220, 40, r.BLACK);

        r.DrawText("Press R to Restart", 290, 280, 20, r.BLACK);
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

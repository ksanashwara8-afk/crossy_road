const r = require("raylib");

const LANE_HEIGHT = 100;
const CAR_LANE_HEIGHT = 50;

const createLane = function (y, screen) {
    const isRoad = Math.random() < 0.55;

    return {
        x: 0,
        y,
        width: screen.WIDTH,
        height: LANE_HEIGHT,
        type: isRoad ? "road" : "grass",
        color: isRoad ? r.DARKGRAY : r.GREEN,
    };
};

const createInitialLanes = function (screen) {
    const lanes = [];

    for (let y = 400; y >= -1000; y -= LANE_HEIGHT) {
        lanes.push(createLane(y, screen));
    }
    const startingLane = lanes.find((lane) => lane.y === 400);

    startingLane.type = "grass";
    startingLane.color = r.GREEN;

    return lanes;
};

const createNextLane = function (lastY, screen) {
    return createLane(lastY - LANE_HEIGHT, screen);
};

const drawLane = function (lane) {
    r.DrawRectangle(lane.x, lane.y, lane.width, lane.height, lane.color);

    if (lane.type === "road") {
        r.DrawLine(
            0,
            lane.y + CAR_LANE_HEIGHT,
            lane.width,
            lane.y + CAR_LANE_HEIGHT,
            r.WHITE,
        );
        for (let x = 0; x < lane.width; x += 100) {
            r.DrawRectangle(x, lane.y + 23, 50, 4, r.WHITE);

            r.DrawRectangle(x, lane.y + 73, 50, 4, r.WHITE);
        }
    } else {
        r.DrawCircle(80, lane.y + 25, 7, r.DARKGREEN);
        r.DrawCircle(220, lane.y + 70, 6, r.DARKGREEN);
        r.DrawCircle(650, lane.y + 30, 7, r.DARKGREEN);
    }
};

const draw = function (lanes) {
    for (const lane of lanes) {
        drawLane(lane);
    }
};

module.exports = {
    LANE_HEIGHT,
    CAR_LANE_HEIGHT,
    createLane,
    createInitialLanes,
    createNextLane,
    draw,
};

const r = require("raylib");

const create = function (x, y, width, height, color) {
    return { x, y, width, height, color };
};

const draw = function (road) {
    r.DrawRectangleRec(road, road.color);

    for (let x = 0; x < road.width; x += 100) {
        r.DrawRectangle(x, road.y + road.height / 2 - 2, 50, 4, r.WHITE);
    }
};

const drawTree = function (x, y) {
    r.DrawRectangle(x + 10, y + 20, 10, 25, r.BROWN);

    r.DrawCircle(x + 15, y + 15, 18, r.Color(23, 145, 23, 255));
    r.DrawCircle(x + 5, y + 20, 12, r.Color(23, 145, 23, 255));
    r.DrawCircle(x + 25, y + 20, 12, r.Color(23, 145, 23, 255));
};

const createSegment = function (y) {
    const isRoad = Math.random() < 0.45;

    const trees = [];

    if (!isRoad) {
        const count = Math.floor(Math.random() * 3) + 2;

        for (let i = 0; i < count; i++) {
            const side = Math.random() < 0.5 ? "left" : "right";

            let x;

            if (side === "left") {
                x = Math.floor(Math.random() * 80) + 20;
            } else {
                x = Math.floor(Math.random() * 80) + 700;
            }
            trees.push({ x, y });
        }
    }

    return { y, isRoad, trees };
};

const drawSegment = function (segment, screen) {
    if (segment.isRoad) {
        draw(create(0, segment.y, screen.WIDTH, 100, r.DARKGRAY));
    } else {
        r.DrawRectangle(0, segment.y, screen.WIDTH, 100, r.DARKGREEN);

        for (const tree of segment.trees) {
            drawTree(tree.x, tree.y);
        }
    }
};

module.exports = {
    create,
    draw,
    drawTree,
    createSegment,
    drawSegment,
};

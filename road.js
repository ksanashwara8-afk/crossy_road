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

    r.DrawCircle(x + 15, y + 15, 18, r.DARKGREEN);
    r.DrawCircle(x + 5, y + 20, 12, r.DARKGREEN);
    r.DrawCircle(x + 25, y + 20, 12, r.DARKGREEN);
};

const drawTrees = function () {
    drawTree(40, 360);
    drawTree(100, 260);
    drawTree(50, 260);
    drawTree(720, 300);
    drawTree(750, 250);
};

module.exports = {
    create,
    draw,
    drawTrees,
};

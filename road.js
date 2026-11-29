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

module.exports = {
    create,
    draw,
};

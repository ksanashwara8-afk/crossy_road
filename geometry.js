const getRandomValue = function ({ max, min }) {
    return Math.floor(Math.random() * (max - min) + min);
};

const checkCollisionRecs = function (rec1, rec2) {
    return (
        rec1.x <= rec2.x + rec2.width &&
        rec1.x + rec1.width >= rec2.x &&
        rec1.y <= rec2.y + rec2.height &&
        rec1.y + rec1.height >= rec2.y
    );
};

const isColliding = function (player, cars) {
    for (const car of cars) {
        if (checkCollisionRecs(car.rect, player.rect)) {
            return true;
        }
    }

    return false;
};

module.exports = {
    getRandomValue,
    checkCollisionRecs,
    isColliding,
};

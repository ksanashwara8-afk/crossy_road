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
    const playerRect = player.getRect();

    for (const group of cars) {
        for (const carRect of group.getRects()) {
            if (checkCollisionRecs(carRect, playerRect)) {
                return true;
            }
        }
    }

    return false;
};

module.exports = {
    getRandomValue,
    checkCollisionRecs,
    isColliding,
};

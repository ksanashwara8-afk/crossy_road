const game = require("./game.js");

const loop = function (world) {
    while (game.running()) {
        game.update(world);
        game.draw(world);
    }
};

const main = function () {
    const world = game.setup();
    loop(world);
    game.teardown();
};

main();

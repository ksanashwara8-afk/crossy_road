const { createGame } = require("./game");

const main = () => {
    const game = createGame();
    game.setup();

    while (game.running()) {
        game.update();
        game.draw();
    }

    game.teardown();
};

main();

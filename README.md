# Chess 3D

Open `index.html` directly in a modern browser. No server, installation, or internet connection is needed. Two players share the board; White moves first. Select a piece to highlight legal destinations, then select a destination. Choose a piece when a pawn promotes. Use Undo to take back a move, New game to restart, and the music button to toggle synthesized sound.

The game implements check, checkmate, stalemate, castling, en passant, promotion, insufficient material, threefold repetition, and the fifty-move rule. Threefold repetition and the fifty-move rule are automatically declared rather than requiring a player claim. Move history uses long algebraic coordinates.

Run engine tests with `node test.js` (Node.js is not required to play).

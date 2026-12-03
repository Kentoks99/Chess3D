const assert=require('assert'), Chess=require('./chess.js');
const g=new Chess();
function play(a,b,p='q'){assert(g.move(8-Number(a[1]),a.charCodeAt(0)-97,8-Number(b[1]),b.charCodeAt(0)-97,p),a+' '+b)}
function perft(n){if(!n)return 1;let count=0;for(const m of g.moves()){const s=g.snapshot();g.apply(m);count+=perft(n-1);g.restore(s)}return count}
assert.strictEqual(perft(1),20);assert.strictEqual(perft(2),400);assert.strictEqual(perft(3),8902);
play('f2','f3');play('e7','e5');play('g2','g4');play('d8','h4');assert.strictEqual(g.status().type,'checkmate');assert(g.undo());assert.strictEqual(g.status().over,false);
g.reset();play('e2','e4');play('a7','a6');play('e4','e5');play('d7','d5');play('e5','d6');assert.strictEqual(g.board[3][3],null);assert.strictEqual(g.board[2][3],'wp');g.undo();assert.strictEqual(g.board[3][3],'bp');
g.reset();for(const [a,b] of [['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','e2'],['g8','f6'],['e1','g1']])play(a,b);assert.strictEqual(g.board[7][5],'wr');assert.strictEqual(g.board[7][6],'wk');g.undo();assert.strictEqual(g.board[7][7],'wr');
g.reset();g.board=Array.from({length:8},()=>Array(8).fill(null));g.board[7][4]='wk';g.board[0][4]='bk';g.board[1][0]='wp';g.turn='w';play('a7','a8','n');assert.strictEqual(g.board[0][0],'wn');
g.reset();for(let i=0;i<2;i++)for(const [a,b] of [['g1','f3'],['g8','f6'],['f3','g1'],['f6','g8']])play(a,b);assert.strictEqual(g.status().type,'threefold repetition');g.undo();assert.notStrictEqual(g.status().type,'threefold repetition');
console.log('All chess engine tests passed (including perft 20/400/8902).');

let index = 0
let X = [
0,
1,
2,
3,
4,
4,
4,
4,
4,
3,
2,
1,
0,
0,
0,
0
]
let y = [
0,
0,
0,
0,
0,
1,
2,
3,
4,
4,
4,
4,
4,
3,
2,
1
]
basic.forever(function () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.LoopingInBackground)
    if (index < X.length) {
        led.plot(X[index], y[index])
        basic.pause(100)
        basic.clearScreen()
        index += 1
    } else {
        index = 0
    }
})

let video
let canvas
let ctx
let particles = []

let hx = window.innerWidth / 2
let hy = window.innerHeight / 2

let pinch = false
let lastPinch = false
let burstCooldown = 0
let handPresent = false
let zoomScale = 1
let openPalm = false
let worldOffsetX = 0
let worldOffsetY = 0
let prevHX = hx
let prevHY = hy
const NUM_PARTICLES = 200

class Particle {

    constructor() {

    let spread = 1.5
    let cluster = 0.35

    // dense cluster near camera
    this.x = hx + (Math.random() - 0.5) * canvas.width * spread * cluster
    this.y = hy + (Math.random() - 0.5) * canvas.height * spread * cluster

    // some distant stars
    if (Math.random() < 0.3) {
        this.x = hx + (Math.random() - 0.5) * canvas.width * spread
        this.y = hy + (Math.random() - 0.5) * canvas.height * spread
    }

    this.vx = 0
    this.vy = 0
    this.baseSize = 2 + Math.random() * 2
    this.size = this.baseSize
    this.sparkle = Math.random() * Math.PI * 2
}


    burst(tx, ty) {
        let dx = this.x - tx
        let dy = this.y - ty
        let dist = Math.sqrt(dx * dx + dy * dy) + 0.1

        let force = 8 / dist
        this.vx += dx * force
        this.vy += dy * force
    }

    update(tx, ty) {

        let dx = tx - this.x
        let dy = ty - this.y
        let dist = Math.sqrt(dx * dx + dy * dy)

        // ✨ PINCH MODE → orbit + attract
        if (handPresent && pinch) {

            if (dist < 300) {
                let force = (300 - dist) * 0.00035
                this.vx += dx * force
                this.vy += dy * force
            }

            // swirl motion
            let angle = Math.atan2(dy, dx)
            this.vx += Math.cos(angle + Math.PI / 2) * 0.04
            this.vy += Math.sin(angle + Math.PI / 2) * 0.04

            // anti-collapse
            if (dist < 60) {
                this.vx -= dx * 0.015
                this.vy -= dy * 0.015
            }

            this.size = this.baseSize * 2
        }


        // 💥 BURST MODE → sparkle explosion
        else if (burstCooldown > 0) {

            this.sparkle += 0.25

            this.vx += Math.cos(this.sparkle) * 0.05
            this.vy += Math.sin(this.sparkle) * 0.05

            this.size = this.baseSize
        }


        // 🖐 OPEN PALM → gentle expand (helps zoom-out)
        else if (handPresent && openPalm) {

            if (dist < 400) {
                let force = (400 - dist) * 0.00025
                this.vx -= dx * force
                this.vy -= dy * force
            }

            this.sparkle += 0.1
            this.vx += Math.cos(this.sparkle) * 0.02
            this.vy += Math.sin(this.sparkle) * 0.02

            this.size = this.baseSize
        }


        // 🌌 IDLE MODE → NO CENTER FORCE
        else {

            this.sparkle += 0.05

            this.vx += Math.cos(this.sparkle) * 0.01
            this.vy += Math.sin(this.sparkle) * 0.01
        }


        // friction
        this.vx *= 0.96
        this.vy *= 0.96

        this.x += this.vx
        this.y += this.vy


        // 🌍 WORLD WRAP (zoom-safe)
        let worldSize = canvas.width * 2

        if (this.x < -worldSize) this.x = worldSize
        if (this.x > worldSize) this.x = -worldSize
        if (this.y < -worldSize) this.y = worldSize
        if (this.y > worldSize) this.y = -worldSize
    }/*  */
    draw(ctx) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = "#cba6f7"
        ctx.fill()
    }
}

export function setupEngine() {

    canvas = document.createElement("canvas")
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    document.body.appendChild(canvas)

    ctx = canvas.getContext("2d")

    video = document.createElement("video")

    video.style.position = "fixed"
    video.style.top = "20px"
    video.style.right = "20px"
    video.style.width = "320px"
    video.style.height = "240px"
    video.style.borderRadius = "16px"
    video.style.border = "3px solid #cba6f7"
    video.style.zIndex = "10"
    video.style.transform = "scaleX(-1)"
    video.autoplay = true
    video.playsInline = true
    video.muted = true

    document.body.appendChild(video)

    const overlay = document.createElement("canvas")
    overlay.width = 320
    overlay.height = 240
    overlay.style.position = "fixed"
    overlay.style.top = "20px"
    overlay.style.right = "20px"
    overlay.style.pointerEvents = "none"
    overlay.style.transform = "scaleX(-1)"
    overlay.style.zIndex = "11"
    document.body.appendChild(overlay)

    const overlayCtx = overlay.getContext("2d")

    for (let i = 0; i < NUM_PARTICLES; i++) {
        particles.push(new Particle())
    }

    const hands = new window.Hands({
        locateFile: (file) =>
            `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    })

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
    })

    hands.onResults(results => {

        overlayCtx.clearRect(0, 0, overlay.width, overlay.height)

        if (results.multiHandLandmarks.length > 0) {

            handPresent = true

            let hand = results.multiHandLandmarks[0]

            // Track finger position
            hx = (1 - hand[8].x) * canvas.width
            hy = hand[8].y * canvas.height


            // PINCH DETECTION
            let thumb = hand[4]
            let index = hand[8]

            let dx = thumb.x - index.x
            let dy = thumb.y - index.y
            let dist = Math.sqrt(dx * dx + dy * dy)

            pinch = dist < 0.05
            


            // ✋ OPEN PALM DETECTION
            let fingersOpen = 0

            if (hand[8].y < hand[6].y) fingersOpen++
            if (hand[12].y < hand[10].y) fingersOpen++
            if (hand[16].y < hand[14].y) fingersOpen++
            if (hand[20].y < hand[18].y) fingersOpen++
            if (hand[4].x < hand[3].x) fingersOpen++

            openPalm = fingersOpen >= 4


            // 🔍 PINCH = Zoom IN
            if (pinch) {
                zoomScale += 0.01
            }

            // 🖐 OPEN PALM = Zoom OUT
            if (openPalm) {
                zoomScale -= 0.02
            }

            // Clamp zoom range
            zoomScale = Math.max(0.7, Math.min(zoomScale, 2))


            // 💥 FIREWORK BURST on release
            if (lastPinch && !pinch) {

                burstCooldown = 40

                for (let p of particles) {
                    p.burst(hx, hy)

                    // sparkle kick
                    p.vx += (Math.random() - 0.5) * 3
                    p.vy += (Math.random() - 0.5) * 3
                }
            }

            lastPinch = pinch


            // Draw hand skeleton
            window.drawConnectors(overlayCtx, hand, window.HAND_CONNECTIONS, {
                color: '#00FFAA',
                lineWidth: 3
            })

            window.drawLandmarks(overlayCtx, hand, {
                color: '#FF0066',
                lineWidth: 2
            })

        } else {

            handPresent = false
            openPalm = false
            pinch = false

            // 🧘 auto zoom reset when no hand
            zoomScale += (1 - zoomScale) * 0.08
        }
    })

    const camera = new window.Camera(video, {
        onFrame: async () => {
            await hands.send({ image: video })
        },
        width: 640,
        height: 480
    })

    camera.start()
    animate()
}
function screenToWorld(x, y) {
    return {
        x: (x - canvas.width / 2) / zoomScale + hx,
        y: (y - canvas.height / 2) / zoomScale + hy
    }
}

function animate() {

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // 🎥 Camera zoom centered on hand
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.scale(zoomScale, zoomScale)
    ctx.translate(-hx, -hy)

    ctx.fillStyle = "#05051a"
    ctx.fillRect(hx - canvas.width, hy - canvas.height, canvas.width * 2, canvas.height * 2)

    let worldHand = screenToWorld(hx, hy)

    for (let p of particles) {
        p.update(worldHand.x, worldHand.y)
        p.draw(ctx)
    }

    // reset transform for UI
    ctx.setTransform(1, 0, 0, 1, 0, 0)

    if (handPresent) {
        ctx.beginPath()
        ctx.arc(hx, hy, 12, 0, Math.PI * 2)
        ctx.fillStyle = pinch ? "#ff6b6b" : "#6bffb0"
        ctx.fill()
    }

    requestAnimationFrame(animate)
}
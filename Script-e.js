// Simple platformer (no asset images). Player = rectangle.
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// logical size (for crispness)
const W = 960, H = 600;
canvas.width = W; canvas.height = H;

let keys = {};
document.addEventListener("keydown", e => { keys[e.code] = true });
document.addEventListener("keyup", e => { keys[e.code] = false });

// player
const player = {
  x: 100, y: 480, w: 40, h: 50,
  vx: 0, vy: 0,
  speed: 4.2, jump: 13,
  grounded: false,
  color: "#2563eb"
};

// gravity
const gravity = 0.6;
const friction = 0.85;

// platforms (static)
let platforms = [
  {x:0,y:550,w:960,h:50},      // ground
  {x:160,y:430,w:140,h:16},
  {x:360,y:360,w:140,h:16},
  {x:560,y:300,w:140,h:16},
  {x:780,y:220,w:140,h:16}
];

// simple coin positions to collect
let coins = [
  {x:200,y:390,r:8,got:false},
  {x:400,y:320,r:8,got:false},
  {x:600,y:260,r:8,got:false},
  {x:820,y:180,r:8,got:false}
];

let score = 0;
const scoreEl = document.getElementById("score");

// collision helpers
function rectIntersect(a,b){
  return !(a.x + a.w < b.x || a.x > b.x + b.w || a.y + a.h < b.y || a.y > b.y + b.h);
}

function update(){
  // input horizontal
  if(keys["ArrowLeft"] || keys["KeyA"]){
    player.vx = -player.speed;
  } else if(keys["ArrowRight"] || keys["KeyD"]){
    player.vx = player.speed;
  } else {
    player.vx *= friction;
    if(Math.abs(player.vx) < 0.2) player.vx = 0;
  }

  // jump
  if((keys["ArrowUp"] || keys["Space"] || keys["KeyW"]) && player.grounded){
    player.vy = -player.jump;
    player.grounded = false;
  }

  // apply gravity
  player.vy += gravity;
  player.x += player.vx;
  player.y += player.vy;

  // world bounds
  if(player.x < 0) player.x = 0;
  if(player.x + player.w > W) player.x = W - player.w;
  if(player.y > H){ // fell off
    resetPlayer();
  }

  // platform collision (simple resolution)
  player.grounded = false;
  for(let p of platforms){
    if(rectIntersect(player, p)){
      // coming from above?
      const prevY = player.y - player.vy;
      if(prevY + player.h <= p.y){
        player.y = p.y - player.h;
        player.vy = 0;
        player.grounded = true;
      } else {
        // collide from sides - push out
        if(player.x < p.x) player.x = p.x - player.w;
        else player.x = p.x + p.w;
        player.vx = 0;
      }
    }
  }

  // coin collection
  for(let c of coins){
    if(!c.got){
      const dx = (player.x + player.w/2) - c.x;
      const dy = (player.y + player.h/2) - c.y;
      if(Math.hypot(dx,dy) < c.r + Math.max(player.w,player.h)/2){
        c.got = true; score += 10;
        scoreEl.textContent = `Score: ${score}`;
      }
    }
  }
}

function resetPlayer(){
  player.x = 100; player.y = 480; player.vx = 0; player.vy = 0;
  score = 0;
  coins.forEach(c => c.got = false);
  scoreEl.textContent = `Score: ${score}`;
}

function draw(){
  // background
  ctx.clearRect(0,0,W,H);
  // sky gradient
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0, "#cfe9ff"); g.addColorStop(1,"#ffffff");
  ctx.fillStyle = g;
  ctx.fillRect(0,0,W,H);

  // platforms
  for(let p of platforms){
    ctx.fillStyle = "#334155";
    roundRect(ctx, p.x, p.y, p.w, p.h, 6, true, false);
    // top stripe
    ctx.fillStyle = "#fff";
    ctx.globalAlpha = 0.06;
    ctx.fillRect(p.x, p.y, p.w, 3);
    ctx.globalAlpha = 1;
  }

  // coins
  for(let c of coins){
    if(c.got) continue;
    ctx.beginPath();
    ctx.fillStyle = "#f59e0b";
    ctx.arc(c.x, c.y, c.r, 0, Math.PI*2);
    ctx.fill();
    ctx.closePath();
  }

  // player
  ctx.fillStyle = player.color;
  roundRect(ctx, player.x, player.y, player.w, player.h, 6, true, false);

  // simple shadow
  ctx.fillStyle = "rgba(2,6,23,0.08)";
  ctx.fillRect(player.x+4, player.y+player.h+2, player.w-8, 6);
}

function roundRect(ctx,x,y,w,h,r,fill,stroke){
  if(typeof r==='undefined') r=6;
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
  if(fill) ctx.fill();
  if(stroke) ctx.stroke();
}

function loop(){
  update(); draw(); requestAnimationFrame(loop);
}
loop();

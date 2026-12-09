const canvas = document.getElementById("meucanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Circle {
    constructor(x,y,radius,color,velocityX,velocityY) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.velocityX = velocityX;
    this.velocityY = velocityY;
    }

   draw(){

   ctx.beginPath();

ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
ctx.fillStyle = this.color;
ctx.fill();
   }

   changeColor() {
      this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
   }
   


update() {
this.x += this.velocityX;
this.y += this.velocityY;

if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
 this.velocityX *= -1;

}
if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
   this.velocityY *= -1;
}

}
}

const circles = [
   new Circle(100, 100, 30, "red", 4, 4),

   new Circle(200, 150, 25, "blue", -3, 5),

   new Circle(300, 200, 35, "green", 5, -4),

   new Circle(150, 300, 20, "purple", -4, -3),

];

let frames = 0;

function animate() {
  frames++;
if (frames % 60 === 0) {
   circles.forEach(circle => {
  
   
   circle.changeColor();
   });
}

ctx.clearRect(0, 0, canvas.width, canvas.height);

circles.forEach(circle => {
   circle.update();
   circle.draw();
})


requestAnimationFrame(animate);
     

  
}
   
animate();


//Marble Maze Game

function setup() {
  createCanvas(800, 600);
  background(220);
}

function draw() {
  // Display game title
  fill(0);
  textSize(24);
  textAlign(CENTER);
  text("Marble Maze - Coming Soon!", width/2, height/2);
  
  // Game loop will go here
  stroke("red");
  strokeWeight(10);  
  fill(100, 255, 100);       // Light green fill
  ellipse(300, 150, 60, 60); // Green circle
}

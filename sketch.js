//Marble Maze Game
//Senior Portfolio 2025

function setup() {
  createCanvas(800, 600);
  background(220);

  // Display game title
  fill(0);
  textSize(24);
  textAlign(CENTER);
  text("Marble Maze - Coming Soon!", width/2, height/2);
}

function draw() {

  // Game loop will go here

  //Marble Component
  stroke("red");
  strokeWeight(10);  
  fill(100, 255, 100);       // Light green fill
  ellipse(300, 150, 60, 60); // Green circle
}

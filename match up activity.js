const GAME_WIDTH = 1920;
const GAME_HEIGHT = 1080;
const SHAPE_SIZE = 130;

const MENU_BUTTON = {
  w: 240,
  h: 65,
  x: (GAME_WIDTH - 180),
  y: 10
};

let shapes = [];
let selected = -1;
let offsetX = 0;
let offsetY = 0;

let canvasScale = 1;
let canvasOffsetX = 0;
let canvasOffsetY = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  initializeGame();
}

// Set up all six shapes
function initializeGame() {
  shapes = [
    { type: "circle", color: [0, 190, 180], startX: 150, startY: 150 },
    { type: "rect", color: [250, 80, 150], startX: 600, startY: 150 },
    { type: "triangle", color: [200, 10, 90], startX: 150, startY: 540 },
    { type: "star", color: [150, 70, 200], startX: 600, startY: 540 },
    { type: "diamond", color: [250, 50, 150], startX: 150, startY: 900 },
    { type: "hexagon", color: [100, 200, 250], startX: 600, startY: 900 }
  ];

  // Target positions
  let targetPositions = [
    { x: 1200, y: 130 },
    { x: 1660, y: 250 },
    { x: 1280, y: 470 },
    { x: 1600, y: 610 },
    { x: 1200, y: 850 },
    { x: 1650, y: 900 }
  ];

  // Randomize target positions
  for (let i = targetPositions.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));

    [targetPositions[i], targetPositions[j]] =
      [targetPositions[j], targetPositions[i]];
  }

  // Assign target positions to shapes
  for (let i = 0; i < shapes.length; i++) {
    shapes[i].targetX = targetPositions[i].x;
    shapes[i].targetY = targetPositions[i].y;

    shapes[i].x = shapes[i].startX;
    shapes[i].y = shapes[i].startY;
    shapes[i].matched = false;
  }

  selected = -1;
  offsetX = 0;
  offsetY = 0;
}

// Adjust canvas to fit the laptop screen
function updateCanvasScale() {
  canvasScale = min(
    width / GAME_WIDTH,
    height / GAME_HEIGHT
  );

  canvasOffsetX = (width - GAME_WIDTH * canvasScale) / 2;
  canvasOffsetY = (height - GAME_HEIGHT * canvasScale) / 2;
}

// Convert mouse position to game coordinates
function screenToGameX(x) {
  return (x - canvasOffsetX) / canvasScale;
}

function screenToGameY(y) {
  return (y - canvasOffsetY) / canvasScale;
}

// Check if game coordinates are inside the Main Menu button
function isOverMenuButton(gameX, gameY) {
  return (
    gameX >= MENU_BUTTON.x &&
    gameX <= MENU_BUTTON.x + MENU_BUTTON.w &&
    gameY >= MENU_BUTTON.y &&
    gameY <= MENU_BUTTON.y + MENU_BUTTON.h
  );
}

// Draw the Main Menu button centered at the top of the screen
function drawMenuButton(isHovered) {
  push();
  fill(isHovered ? 225 : 255);
  stroke(0);
  strokeWeight(4);
  rect(MENU_BUTTON.x, MENU_BUTTON.y, MENU_BUTTON.w, MENU_BUTTON.h, 15);

  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(32);
  text(
    "Main Menu",
    MENU_BUTTON.x + MENU_BUTTON.w / 2,
    MENU_BUTTON.y + MENU_BUTTON.h / 2
  );
  pop();
}

// Draw the different shapes
function drawShape(type, color, x, y) {
  push();

  translate(x, y);
  stroke(0);
  strokeWeight(4);
  fill(color);

  const half = SHAPE_SIZE / 2;

  if (type === "circle") {
    circle(0, 0, SHAPE_SIZE);
  }

  else if (type === "rect") {
    rectMode(CENTER);
    rect(0, 0, SHAPE_SIZE, SHAPE_SIZE);
    rectMode(CORNER);
  }

  else if (type === "triangle") {
    triangle(-half, half, half, half, 0, -half);
  }

  else if (type === "star") {
    beginShape();

    for (let i = 0; i < 10; i++) {
      let angle = -HALF_PI + i * PI / 5;
      let radius = i % 2 === 0 ? half : half * 0.45;

      vertex(
        cos(angle) * radius,
        sin(angle) * radius
      );
    }

    endShape(CLOSE);
  }

  else if (type === "diamond") {
    quad(
      0, -half,
      half, 0,
      0, half,
      -half, 0
    );
  }

  else if (type === "hexagon") {
    beginShape();

    for (let i = 0; i < 6; i++) {
      let angle = i * TWO_PI / 6;

      vertex(
        cos(angle) * half,
        sin(angle) * half
      );
    }

    endShape(CLOSE);
  }

  pop();
}

// Main draw function
function draw() {
  background(245);

  updateCanvasScale();

  let gameMouseX = screenToGameX(mouseX);
  let gameMouseY = screenToGameY(mouseY);
  let hoveringMenu = isOverMenuButton(gameMouseX, gameMouseY);
  cursor(hoveringMenu ? HAND : ARROW);

  push();

  translate(canvasOffsetX, canvasOffsetY);
  scale(canvasScale);

  // Background
  noStroke();
  fill(245);
  rect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // Divider line
  stroke(80);
  strokeWeight(5);
  line(
    GAME_WIDTH / 2,
    0,
    GAME_WIDTH / 2,
    GAME_HEIGHT
  );

  // Draw target shapes
  for (let shape of shapes) {
    drawShape(
      shape.type,
      220,
      shape.targetX,
      shape.targetY
    );
  }

  // Draw draggable shapes
  for (let shape of shapes) {
    drawShape(
      shape.type,
      shape.color,
      shape.x,
      shape.y
    );
  }

  // Draw Main Menu button on top
  drawMenuButton(hoveringMenu);

  pop();

  // Check if all shapes have been matched
  if (
    shapes.length > 0 &&
    shapes.every(shape => shape.matched)
  ) {
    window.location.href = "index.html";
  }
}

// Select a shape or click Main Menu button
function mousePressed() {
  updateCanvasScale();

  let gameMouseX = screenToGameX(mouseX);
  let gameMouseY = screenToGameY(mouseY);

  // Ignore clicks outside the game area
  if (
    gameMouseX < 0 ||
    gameMouseX > GAME_WIDTH ||
    gameMouseY < 0 ||
    gameMouseY > GAME_HEIGHT
  ) {
    return;
  }

  // Redirect to main menu if button is clicked
  if (isOverMenuButton(gameMouseX, gameMouseY)) {
    window.location.href = "index.html";
    return;
  }

  for (let i = shapes.length - 1; i >= 0; i--) {
    let shape = shapes[i];

    if (shape.matched) continue;

    if (
      gameMouseX >= shape.x - SHAPE_SIZE / 2 &&
      gameMouseX <= shape.x + SHAPE_SIZE / 2 &&
      gameMouseY >= shape.y - SHAPE_SIZE / 2 &&
      gameMouseY <= shape.y + SHAPE_SIZE / 2
    ) {
      selected = i;

      offsetX = gameMouseX - shape.x;
      offsetY = gameMouseY - shape.y;

      break;
    }
  }
}

// Move selected shape
function mouseDragged() {
  if (selected !== -1) {
    let shape = shapes[selected];

    shape.x = screenToGameX(mouseX) - offsetX;
    shape.y = screenToGameY(mouseY) - offsetY;
  }
}

// Check if shape matches its target
function mouseReleased() {
  if (selected !== -1) {
    let shape = shapes[selected];

    if (
      dist(
        shape.x,
        shape.y,
        shape.targetX,
        shape.targetY
      ) < SHAPE_SIZE * 0.65
    ) {
      shape.x = shape.targetX;
      shape.y = shape.targetY;

      shape.matched = true;
    }

    else {
      shape.x = shape.startX;
      shape.y = shape.startY;
    }
  }

  selected = -1;
}

// Resize canvas when browser window changes
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  updateCanvasScale();
}

// Make functions available to p5.js
window.setup = setup;
window.draw = draw;
window.mousePressed = mousePressed;
window.mouseDragged = mouseDragged;
window.mouseReleased = mouseReleased;
window.windowResized = windowResized;
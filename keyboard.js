export class Keyboard {

  constructor() {
    this.inputColors = ["lightpink", "navy", "turquoise", "yellow", "darkbrown", "magenta", "maroon", "blue", "purple", "orange"];
    this.completionUntil = 0;

    this.resetPattern();
  }

  resetPattern() {
    this.outputColors = Array.from({length: 5}, () => random(this.inputColors));
    this.currentOutputIndex = 0;
  }

  drawKeyboard() {
    background("lightblue");

    const scale = Math.min(width / 1280, height / 720);
    const offsetX = (width - 1280 * scale) / 2;
    const offsetY = (height - 720 * scale) / 2;
    const scaled = (x, y, w, h) => [offsetX + x * scale, offsetY + y * scale, w * scale, h * scale];

    const drawRect = (x, y, w, h, radius) => {
      const r = scaled(x, y, w, h);
      rect(r[0], r[1], r[2], r[3], radius * scale);
    };

    const drawText = (value, x, y, size) => {
      textSize(size * scale);
      text(value, offsetX + x * scale, offsetY + y * scale);
    };

    //structure of the keyboard 
    fill("black");
    strokeWeight(3);
    fill("green");
    drawRect(50, 250, 1175, 410, 40);

    fill("black");
    strokeWeight(4);
    fill("lightgreen");
    drawRect(70, 50, 1125, 200, 40);

    //keys of the keyboard (10 keys)
    strokeWeight(3);
    fill(this.inputColors[0]);
    drawRect(130, 300, 110, 110, 20);
    drawText("0", 1085, 505, 32);

    fill(this.inputColors[1]);
    drawRect(355, 300, 110, 110, 20);
    drawText("1", 185, 355, 32);

    fill(this.inputColors[2]);
    drawRect(580, 300, 110, 110, 20);
    drawText("2", 410, 355, 32);

    fill(this.inputColors[3]);
    drawRect(805, 300, 110, 110, 20);
    drawText("3", 635, 355, 32);

    fill(this.inputColors[4]);
    drawRect(1030, 300, 110, 110, 20);
    drawText("4", 860, 355, 32);

    fill(this.inputColors[5]);
    drawRect(130, 450, 110, 110, 20);
    drawText("5", 1085, 355, 32);

    fill(this.inputColors[6]);
    drawRect(355, 450, 110, 110, 20);
    drawText("6", 185, 505, 32);

    fill(this.inputColors[7]);
    drawRect(580, 450, 110, 110, 20);
    drawText("7", 410, 505, 32);

    fill(this.inputColors[8]);
    drawRect(805, 450, 110, 110, 20);
    drawText("8", 635, 505, 32);

    fill(this.inputColors[9]);
    drawRect(1030, 450, 110, 110, 20);
    drawText("9", 860, 505, 32);

    //Extra keys of the keyboard (3 keys)
    fill("grey");
    drawRect(297.5, 590, 675, 60, 20);
    drawRect(130, 590, 130, 60, 20);
    drawRect(1010, 590, 130, 60, 20);

    //Output Keys
    strokeWeight(3);
    fill(this.outputColors[0]);
    drawRect(160, 80, 130, 130, 20);

    fill(this.outputColors[1]);
    drawRect(360, 80, 130, 130, 20);

    fill(this.outputColors[2]);
    drawRect(551, 80, 130, 130, 20);

    fill(this.outputColors[3]);
    drawRect(752, 80, 130, 130, 20);

    fill(this.outputColors[4]);
    drawRect(943, 80, 130, 130, 20);

    fill("black");
    textAlign(CENTER, CENTER);
    drawText("Match the Colors, Press the Keys in Order!", 635, 25, 32);
    if (millis() < this.completionUntil) {
      drawText("pattern complete", windowWidth/2, windowHeight/3, 24);
    }

    this.drawBackButton();
  }

  drawBackButton() {
    const scale = Math.min(width / 1280, height / 720);
    const buttonWidth = 130 * scale;
    const buttonHeight = 45 * scale;
    const buttonX = 20 * scale;
    const buttonY = height - 65 * scale;
    const isHovered = mouseX >= buttonX && mouseX <= buttonX + buttonWidth &&
      mouseY >= buttonY && mouseY <= buttonY + buttonHeight;

    push();
    rectMode(CORNER);
    textAlign(CENTER, CENTER);
    stroke(0);
    strokeWeight(2);
    fill(isHovered ? "lightgray" : "white");
    rect(buttonX, buttonY, buttonWidth, buttonHeight, 10 * scale);
    noStroke();
    fill(0);
    textSize(20 * scale);
    text("Back", buttonX + buttonWidth / 2, buttonY + buttonHeight / 2);
    pop();
  }

  handleMouseClick() {
    const scale = Math.min(width / 1280, height / 720);
    const buttonX = 20 * scale;
    const buttonY = height - 65 * scale;
    return mouseX >= buttonX && mouseX <= buttonX + 130 * scale &&
      mouseY >= buttonY && mouseY <= buttonY + 45 * scale;
  }

  handleKeyPress(pressedKey) {
    console.log(`Key pressed: ${pressedKey}`);
      if (!/^[0-9]$/.test(pressedKey)) {
        return;
      }

      const inputIndex = pressedKey === "0" ? 9 : Number(pressedKey) - 1;

      if (this.inputColors[inputIndex] !== this.outputColors[this.currentOutputIndex]) {
        return;
      }
      this.currentOutputIndex++;
      if (this.currentOutputIndex === this.outputColors.length) {
        this.resetPattern();
        this.completionUntil = millis() + 2000;
      }
  }
}

let table;
let labels = []; // leave empty to stop duplication
let colors = ["#E76F51", "#F4A261", "#A3B18A","#4CC9F0", "#4895EF"];
let circleTexts = ["3.1%", "4.2%", "7%", "8.3%", "7.7%"]; 
let speeds = [];
let holdAmounts = [0.08, 0.08, 0.08, 0.08, 0.08];

async function setup() {
  createCanvas(1000, 900);
  textAlign(CENTER, TOP);
  textSize(12);
  table = await loadTable("IN32-4.0-unemployment--by-SEB--table-format.csv", ",", "header");

  let rows = table.getRows();
  
  for (let r = 0; r < rows.length; r++) {
    let groupName = rows[r].getString('Socio-economic background');
    let pct = rows[r].getNum('Percentage (%)');

    labels.push(groupName);
    speeds.push(map(pow(pct,2/ 3), 0, 8.5, 0, 0.1));
    //speeds.push(map(pct, 0, 9, 0.02, 0.1));
  }
}

function draw() {
  background(220);

  fill(30);
  noStroke();
  textSize(26);
  textStyle(BOLD);
  text("2025 Unemployment by Occupational Class", width / 2, 30);

  if (speeds.length === 0) {
    return;
  }

  textSize(13);
  textStyle(NORMAL);

  let numCircles = 5;
  let minDiameter = 15;
  let ellipseWidth = 75;
  let ellipseHeight = 75;
  let y = height / 2;
  let spacing = width / (numCircles + 1);

  for (let i = 1; i <= numCircles; i++) {
    let x = spacing * i;
    
    // Individual outer ellipse
    noFill();
    stroke(50);
    strokeWeight(2);
    ellipse(x, y, ellipseWidth, ellipseHeight);
 
    let rawWave = sin(frameCount * speeds[i - 1]) + holdAmounts[i - 1];
    let heldWave = constrain(rawWave, -1, 1);
    let currentDiameter = map(heldWave, -1, 1, minDiameter, ellipseWidth);

    // Inner breathing circle
    fill(colors[i - 1]);
    noStroke();
    circle(x, y, currentDiameter);

    //TEXT IN THE CENTRE OF EACH CIRCLE
    fill(30);
    textAlign(CENTER, CENTER);
    text(circleTexts[i - 1], x, y);

  // labels
    fill(30);
    let labelY = y + (ellipseHeight / 2) + 12;
    text(labels[i - 1], x, labelY);
  
    
  }
}

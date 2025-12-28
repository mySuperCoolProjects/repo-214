function init() {
  var svg = document.querySelector("svg"),
    width = document.body.clientWidth,
    height = document.body.clientHeight,
    centerX = width / 2,
    centerY = height / 2,
    lines = width < 500 ? 50 : 80,
    speed = 10,
    start,
    rAF;

  svg.innerHTML = "";
  window.cancelAnimationFrame(rAF);
  (height = document.body.clientHeight), (width = document.body.clientWidth);

  for (i = 0; i < lines / 2; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (0 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: width / lines * i,
      y1: centerY,
      x2: centerX,
      y2: centerY - height / lines * i,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 0; i < lines / 2; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (0 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: centerX + width / lines * i,
      y1: centerY,
      x2: centerX,
      y2: height / lines * i,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 1; i < lines / 2 + 1; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (0 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: width / lines * i,
      y1: centerY,
      x2: centerX,
      y2: centerY + height / lines * i,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 1; i < lines / 2 + 1; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (0 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: centerX + width / lines * i,
      y1: centerY,
      x2: centerX,
      y2: height - height / lines * i,
      stroke: color
    });
    svg.appendChild(line);
  }
/*
  for (i = 1; i < lines; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (0 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: 1,
      y1: i * (height / lines),
      x2: i * width / lines,
      y2: height,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 1; i < lines; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (50 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: width,
      y1: i * height / lines,
      x2: i * width / lines,
      y2: 1,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 1; i < lines; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (100 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: i * width / lines,
      y1: height,
      x2: width,
      y2: height - i * height / lines,
      stroke: color
    });
    svg.appendChild(line);
  }

  for (i = 1; i < lines; i++) {
    var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    color = "hsla(" + (150 + i * 10) + ", 50%, 40%, .4)";
    setAttributes(line, {
      x1: 1,
      y1: height - i * height / lines,
      x2: i * width / lines,
      y2: 1,
      stroke: color
    });
    svg.appendChild(line);
  }
*/
  everyLine = document.querySelectorAll("line");

  start = 0;

  function animateColor() {
    start++;

    // console.log(start % 360);

    for (i = 0; i < everyLine.length; i++) {
      everyLine[i].style.stroke = "hsla(" + (start + i * speed) % 360 + ", 50%, 40%, .4)";
    }
    
    rAF = window.requestAnimationFrame(animateColor);
  }

  animateColor();
}

init();
window.addEventListener("resize", init);

function setAttributes(el, options) {
  Object.keys(options).forEach(function(attr) {
    el.setAttribute(attr, options[attr]);
  });
}

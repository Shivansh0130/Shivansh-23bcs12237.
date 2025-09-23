const svg = document.getElementById('drawingArea');

let isDrawing = false;
let startX = 0;
let startY = 0;
let currentShape = null;

// Convert mouse event coordinates to SVG coordinates
function getSVGPoint(event) {
  const pt = svg.createSVGPoint();
  pt.x = event.clientX;
  pt.y = event.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

svg.addEventListener('mousedown', (e) => {
  isDrawing = true;
  const point = getSVGPoint(e);

  startX = point.x;
  startY = point.y;

  // Create a new rectangle
  currentShape = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  currentShape.setAttribute('x', startX);
  currentShape.setAttribute('y', startY);
  currentShape.setAttribute('width', 0);
  currentShape.setAttribute('height', 0);
  currentShape.setAttribute('fill', 'rgba(0, 128, 255, 0.4)');
  currentShape.setAttribute('stroke', '#0056b3');
  currentShape.setAttribute('stroke-width', 2);

  svg.appendChild(currentShape);
});

svg.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;
  const point = getSVGPoint(e);

  let width = point.x - startX;
  let height = point.y - startY;

  // Handle dragging in any direction
  if (width < 0) {
    currentShape.setAttribute('x', point.x);
    width = Math.abs(width);
  } else {
    currentShape.setAttribute('x', startX);
  }

  if (height < 0) {
    currentShape.setAttribute('y', point.y);
    height = Math.abs(height);
  } else {
    currentShape.setAttribute('y', startY);
  }

  currentShape.setAttribute('width', width);
  currentShape.setAttribute('height', height);
});

svg.addEventListener('mouseup', () => {
  if (isDrawing) {
    isDrawing = false;
    currentShape = null;  // ready for the next shape
  }
});

// Cancel drawing if mouse leaves the SVG area mid-draw
svg.addEventListener('mouseleave', () => {
  if (isDrawing) {
    isDrawing = false;
    if (currentShape) {
      svg.removeChild(currentShape);
      currentShape = null;
    }
  }
});

function drawHill(context, colour, top, height, width) {
    context.fillStyle = colour;
    context.beginPath();
    context.moveTo(0, 640);
    for (let x = 0; x <= 960; x += 10) {
        context.lineTo(x, top + Math.sin(x / width) * height);
    }
    context.lineTo(960, 640);
    context.fill();
}

function drawScene(context, colours) {
    context.fillStyle = colours[0];
    context.fillRect(0, 0, 960, 640);
    context.fillStyle = colours[1];
    context.beginPath();
    context.arc(690, 210, 80, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = colours[2];
    drawHill(context, colours[2], 380, 40, 130);
    context.fillStyle = colours[3];
    drawHill(context, colours[3], 460, 30, 90);
    context.fillStyle = colours[4];
    context.beginPath();
    context.arc(330, 230, 120, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = colours[5];
    context.beginPath();
    context.ellipse(330, 230, 45, 120, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = colours[6];
    context.fillRect(305, 370, 50, 40);
    context.fillStyle = colours[7];
    drawHill(context, colours[7], 580, 20, 110);
}

function makeCanvas(colours) {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    drawScene(ctx, colours);
    return canvas;
}

window.sample = {
    photo: makeCanvas(['#F2D0A0', '#FF6B35', '#D9A27A', '#A9745F', '#C8452B', '#F1EFE7', '#3A2C2A', '#2B2524']),
    depth: makeCanvas(['#000000', '#141414', '#3C3C3C', '#6E6E6E', '#C8C8C8', '#C8C8C8', '#C8C8C8', '#F0F0F0'])
};
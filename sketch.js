class Figura {

 constructor(x, y, tam, col) {

  this.x = x;

  this.y = y;

  this.tam = tam;

  this.col = col;

 }



 display() {

  fill(this.col);

  rect(this.x, this.y, this.tam);
 }

}



let figuras = [];



function setup() {

 createCanvas(503, 400);

 noStroke();



 figuras = [

  new Figura(200, 170, 160, '#1eddd0'),

  new Figura(200, 160, 120, '#b375b2'),

  new Figura(200, 150, 60, '#e1d721')

 ];

}



function draw() {

 background(155);



 for (const figura of figuras) {

  figura.display();

 }

}
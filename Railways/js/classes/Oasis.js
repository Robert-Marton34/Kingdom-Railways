class Oasis extends Tile {
    constructor({positionX, positionY, boardsize}){
        super({positionX, positionY, boardsize})
        this.image = new Image();
        this.image.src = './assets/oasis.png';
    }

    draw(){
        this.image.onload = () => {
            ctx.drawImage(this.image, this.width * this.positionX, this.height * this.positionY, this.width, this.height); 
        }
    }
}
class Bridge extends Tile {
    constructor({positionX, positionY, boardsize, horizontal}){
        super({positionX, positionY, boardsize})
        this.horizontal = horizontal
        this.image = new Image();
        this.image.src = './assets/bridge.png';
    }

    draw(){
        this.image.onload = () => {
            if(!this.horizontal){
                ctx.drawImage(this.image, this.width * this.positionX, this.height * this.positionY, this.width, this.height); 
            }
            else{
                this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 1);
            }
        }
    }
 
    changeImage(){
        this.image.src = './assets/bridge_rail.png';
        this.draw();
    }
}
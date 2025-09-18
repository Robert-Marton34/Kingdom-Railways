class Empty extends Tile {
    constructor({positionX, positionY, boardsize}){
        super({positionX, positionY, boardsize})
        this.image = new Image();
        this.image.src = './assets/empty.png';
        this.clickCount = 0;
        this.rotateCount = 0;
    }

    draw(){
        this.image.onload = () => {
            ctx.drawImage(this.image, this.width * this.positionX, this.height * this.positionY, this.width, this.height); 
        }
    }

    changeImageStraight(){
        this.image.src = './assets/straight_rail.png';
        this.draw();
    }

    changeImageCurved(){
        this.image.src = './assets/curve_rail.png';
        this.draw();
    }

    changeImageRotation(){
        if(this.rotateCount === 0){
            this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 0);
            this.draw();
        }
        else if(this.rotateCount === 1){
            this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 1);
            this.draw();
        }
        else if(this.rotateCount === 2){
            this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 2);
            this.draw();
        }
        else if(this.rotateCount === 3){
            this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 3);
            this.draw();
        }
    }
}
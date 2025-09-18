class Mountain extends Tile {
    constructor({positionX, positionY, boardsize, orientation}){
        super({positionX, positionY, boardsize})
        this.image = new Image();
        this.image.src = './assets/mountain.png';
        this.orientation = orientation;
    }

    draw(){
        this.image.onload = () => {
            if(this.orientation === 'BR'){
                ctx.drawImage(this.image, this.width * this.positionX, this.height * this.positionY, this.width, this.height); 
            }
            else if(this.orientation === 'BL'){
                this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 1);
            }
            else if(this.orientation === 'TL'){
                this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 2);
            }
            else if(this.orientation === 'TR'){
                this.rotate(this.image, this.width, this.height, this.positionX, this.positionY, 3);
            }
        }
    }

    changeImage(){
        this.image.src = './assets/mountain_rail.png';
        this.draw();
    }
}
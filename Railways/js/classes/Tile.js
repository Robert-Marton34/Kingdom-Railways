class Tile {
    constructor({positionX, positionY, boardsize}){
        this.positionX = positionX;
        this.positionY = positionY;
        this.boardsize = boardsize;
        if (boardsize == 5){
            this.height = 140;
            this.width = 140;
        }
        else if (boardsize == 7){
            this.height = 100;
            this.width = 100;
        }
    }

    rotate(image, width, height, positionX, positionY, rotations){
        ctx.save();
        ctx.translate(width * positionX + width / 2, height * positionY + height / 2);
        if (rotations === 1) {
            ctx.rotate(Math.PI / 2); 
        }
        else if (rotations === 2) {
            ctx.rotate(Math.PI); 
        }
        else if (rotations === 3) {
            ctx.rotate(-Math.PI / 2); 
        }
        ctx.drawImage(image, -width / 2, -height / 2, width, height);
        ctx.restore();
    }

    isClicked(x, y){
        return (
            x >= this.width * this.positionX &&
            x <= this.width * (this.positionX + 1) &&
            y >= this.height * this.positionY &&
            y <= this.height * (this.positionY + 1)
        );
    }
}
const xCoords = ["a", "b", "c", "d", "e", "f", "g", "h"];
const yCoords = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const getCoordsByChessPosition = (
    position: string,
    flipped: boolean = false
): [number, number] => {
    const [xCoord, yCoord] = position.split("");
    const x = xCoords.indexOf(xCoord);
    const y = Math.abs(yCoords.indexOf(yCoord) - 7);
    return [x, y];
};

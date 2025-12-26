import { Chess, Square } from "chess.js";
import { useRef, useState } from "react";
import { ChessBoard, Figure } from "src/components";
import { BoardFiguresProps } from "src/components/ChessBoard/Figures";
import { getChessPosition, getCoordsByChessPosition } from "src/utils";

const boardBackgraund = "assets/board.png";
type ChessBoard = ReturnType<Chess["board"]>;
export const Board = () => {
    const { current: chess } = useRef(new Chess());
    const [figures, setFigures] = useState<ChessBoard>(chess.board());
    const [winner, setWinner] = useState<{ winner: "w" | "b" } | null>(null);
    const [hoverCoords, setHoverCoords] = useState<[number, number] | null>(
        null
    );
    const [highlightCurrent, setHighlightCurrent] = useState<
        [number, number] | null
    >(null);
    const [lastMoveHighlightSquares, setLastMoveHighlightSquares] = useState<{
        from: [number, number];
        to: [number, number];
    } | null>(null);
    const [hintSquares, setHintSquares] = useState<
        Array<{ coords: [number, number]; isCapture: boolean }>
    >([]);

    const onStartDragging = (coordX: number, coordY: number) => {
        const coords = getChessPosition(coordX, coordY);
        const possibleMoves = chess.moves({
            square: coords as Square,
            verbose: true,
        });
        if (possibleMoves.length) {
            setHintSquares(
                possibleMoves.map(({ to, captured }) => {
                    return {
                        coords: getCoordsByChessPosition(to),
                        isCapture: !!captured,
                    };
                })
            );
        } else {
            setHintSquares([]);
        }

        setHighlightCurrent([coordX, coordY]);
        setHoverCoords([coordX, coordY]);
    };
    const onDragging = (coordX: number, coordY: number) => {
        if (hoverCoords) {
            const [prevX, prevY] = hoverCoords;
            if (prevX !== coordX || prevY !== coordY) {
                setHoverCoords([coordX, coordY]);
            }
        }
    };
    const onEndDragging = (
        startX: number,
        startY: number,
        targetX: number,
        targetY: number
    ): boolean => {
        setHoverCoords(null);
        try {
            const from = getChessPosition(startX, startY);
            const to = getChessPosition(targetX, targetY);

            chess.move({ from, to });
            setHintSquares([]);
            setFigures(chess.board());

            const history = chess.history({ verbose: true });
            const lastMove = history.at(-1);
            if (lastMove) {
                if (chess.isGameOver()) {
                    alert(`${lastMove.color === "b" ? "Black" : "White"} win!`);
                }
                setLastMoveHighlightSquares({
                    from: getCoordsByChessPosition(lastMove.from),
                    to: getCoordsByChessPosition(lastMove.to),
                });
            }

            return true;
        } catch {
            return false;
        }
    };

    return (
        <ChessBoard className="w-[800px] aspect-square">
            {!!hintSquares.length &&
                hintSquares.map(({ coords, isCapture }) => (
                    <ChessBoard.HintSquare
                        coords={coords}
                        isCapture={isCapture}
                        key={coords.toLocaleString()}
                    />
                ))}
            {hoverCoords && <ChessBoard.HoverSquare coords={hoverCoords} />}
            {highlightCurrent && (
                <ChessBoard.HighlightSquare coords={highlightCurrent} />
            )}
            {lastMoveHighlightSquares && (
                <>
                    <ChessBoard.HighlightSquare
                        coords={lastMoveHighlightSquares.from}
                    />
                    <ChessBoard.HighlightSquare
                        coords={lastMoveHighlightSquares.to}
                    />
                </>
            )}
            <ChessBoard.Figures
                onStartDragging={onStartDragging}
                onDragging={onDragging}
                onEndDragging={onEndDragging}
                figures={figures.reduce((prev, cur, y) => {
                    cur.forEach((item, x) => {
                        if (item) {
                            prev.push({
                                figure: (
                                    <Figure
                                        color={item.color}
                                        name={item.type}
                                    />
                                ),
                                x,
                                y,
                            });
                        }
                    });
                    return prev;
                }, [] as BoardFiguresProps["figures"])}
            />
            <ChessBoard.Background url={boardBackgraund} />
            <ChessBoard.Coordinates
                light="#efcca1"
                dark="#c26b38"
                xCoords={["a", "b", "c", "d", "e", "f", "g", "h"]}
                yCoords={["1", "2", "3", "4", "5", "6", "7", "8"]}
            />
        </ChessBoard>
    );
};

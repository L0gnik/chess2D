import clsx from "clsx";
import { Coordinates } from "./Coordinates";
import { Background } from "./Background";
import { Figures } from "./Figures";
import { HoverSquare } from "./HoverSquare";
import { HighlightSquare } from "./HighlightSquare";
import { HintSquare } from "./HintSquare";

type BoardProps = {
    children: React.ReactNode;
    className?: string;
};
export const ChessBoard = ({ children, className }: BoardProps) => {
    return <div className={clsx("relative", className)}>{children}</div>;
};

ChessBoard.Coordinates = Coordinates;
ChessBoard.Background = Background;
ChessBoard.Figures = Figures;
ChessBoard.HoverSquare = HoverSquare;
ChessBoard.HighlightSquare = HighlightSquare;
ChessBoard.HintSquare = HintSquare;

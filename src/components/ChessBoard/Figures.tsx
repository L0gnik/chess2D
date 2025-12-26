import { useRef } from "react";
import {
    getCoordsByMousePosition,
    getExactTranslateValues,
    getMousePosition,
    getRoundedTranslateValues,
} from "src/utils";

const getCoordsByElement = (
    figure: HTMLElement
): { coordX: number; coordY: number } => {
    const coordX = figure.getAttribute("data-x");
    const coordY = figure.getAttribute("data-y");
    if (!coordX || !coordY)
        throw Error("[data-x] or [data-y] attribute not found");
    return { coordX: Number(coordX), coordY: Number(coordY) };
};
const getFigureFromTarget = (target: HTMLElement): HTMLElement | null => {
    return target.closest("[data-x][data-y]");
};

type Figure = { x: number; y: number; figure: React.ReactNode | null };
export type BoardFiguresProps = {
    figures: Figure[];
    onEndDragging: (
        startX: number,
        startY: number,
        targetX: number,
        targetY: number
    ) => boolean;
    onStartDragging: (coordX: number, coordY: number) => void;
    onDragging: (coordX: number, coordY: number) => void;
};
export const Figures = ({
    figures,
    onStartDragging: onStartDraggingProps,
    onDragging: onDraggingProps,
    onEndDragging: onEndDraggingProps,
}: BoardFiguresProps) => {
    const draggingFigure = useRef<HTMLElement>(null);
    const onStartDragging = (
        e: React.MouseEvent<HTMLDivElement, MouseEvent>
    ) => {
        const figure = getFigureFromTarget(e.target as HTMLElement);
        if (!figure) return;
        draggingFigure.current = figure;
        const { mouseX, mouseY } = getMousePosition(
            e.clientX,
            e.clientY,
            e.currentTarget
        );
        const { coordX, coordY } = getCoordsByMousePosition(
            mouseX,
            mouseY,
            e.currentTarget,
            8
        );
        const { translateX, translateY } = getExactTranslateValues(
            mouseX,
            mouseY,
            e.currentTarget,
            800,
            8
        );

        figure.style.transform = `translate(${translateX}%, ${translateY}%)`;
        figure.style.cursor = "grabbing";
        figure.style.zIndex = "10";

        onStartDraggingProps(coordX, coordY);
    };
    const onDragging = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (draggingFigure.current) {
            const figure = draggingFigure.current;
            const { mouseX, mouseY } = getMousePosition(
                e.clientX,
                e.clientY,
                e.currentTarget
            );
            const { translateX, translateY } = getExactTranslateValues(
                mouseX,
                mouseY,
                e.currentTarget,
                800,
                8
            );
            const { coordX, coordY } = getCoordsByMousePosition(
                mouseX,
                mouseY,
                e.currentTarget,
                8
            );
            figure.style.transform = `translate(${translateX}%, ${translateY}%)`;

            onDraggingProps(coordX, coordY);
        }
    };
    const onEndDragging = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (draggingFigure.current) {
            const figure = draggingFigure.current;
            const { mouseX, mouseY } = getMousePosition(
                e.clientX,
                e.clientY,
                e.currentTarget
            );
            const { coordX: startX, coordY: startY } =
                getCoordsByElement(figure);
            const { coordX: targetX, coordY: targetY } =
                getCoordsByMousePosition(mouseX, mouseY, e.currentTarget, 8);

            figure.style.cursor = "";
            figure.style.zIndex = "";
            draggingFigure.current = null;

            let finalX = startX;
            let finalY = startY;
            const isSuccessMove = onEndDraggingProps(
                startX,
                startY,
                targetX,
                targetY
            );
            if ((startX !== targetX || startY !== targetY) && isSuccessMove) {
                finalX = targetX;
                finalY = targetY;
            }
            const { translateX, translateY } = getRoundedTranslateValues(
                finalX,
                finalY
            );
            figure.style.transform = `translate(${translateX}%, ${translateY}%)`;
        }
    };

    return (
        <div
            className="absolute inset-0 z-10"
            onMouseDown={onStartDragging}
            onMouseMove={onDragging}
            onMouseUp={onEndDragging}
            onDragStart={(e) => e.preventDefault()}
        >
            {figures.map(({ figure, x, y }) => {
                const { translateX, translateY } = getRoundedTranslateValues(
                    x,
                    y
                );
                return (
                    <div
                        data-x={x}
                        data-y={y}
                        key={`${x}${y}`}
                        className="absolute size-[calc(100%/8)]"
                        style={{
                            transform: `translate(${translateX}%, ${translateY}%)`,
                        }}
                    >
                        {figure}
                    </div>
                );
            })}
        </div>
    );
};

import clsx from "clsx";
import { forwardRef } from "react";
import { getRoundedTranslateValues } from "src/utils";

export const HintSquare = forwardRef<
    HTMLDivElement,
    { coords: [number, number]; isCapture?: boolean }
>(({ coords: [coordX, coordY], isCapture = false }, ref) => {
    const { translateX, translateY } = getRoundedTranslateValues(
        coordX,
        coordY
    );
    return (
        <div
            ref={ref}
            className={clsx(
                "absolute size-[calc(100%/8)] bg-clip-content rounded-full",
                isCapture
                    ? "border-solid border-[9px] border-[#00000040]"
                    : "p-[4.2%] bg-[#00000040]"
            )}
            style={{
                transform: `translate(${translateX}%, ${translateY}%)`,
            }}
        ></div>
    );
});

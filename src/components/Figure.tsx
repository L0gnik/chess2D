import clsx from "clsx";

export type FigureName = "b" | "k" | "n" | "p" | "q" | "r";
export type FigureColor = "b" | "w";
const figureTextures: Record<FigureColor, Record<FigureName, string>> = {
    b: {
        b: "/assets/bb.png",
        k: "/assets/bk.png",
        n: "/assets/bn.png",
        p: "/assets/bp.png",
        q: "/assets/bq.png",
        r: "/assets/br.png",
    },
    w: {
        b: "/assets/wb.png",
        k: "/assets/wk.png",
        n: "/assets/wn.png",
        p: "/assets/wp.png",
        q: "/assets/wq.png",
        r: "/assets/wr.png",
    },
} as const;

type FigureProps = {
    name: FigureName;
    color: FigureColor;
    className?: string;
};

export const Figure = ({ name, color, className }: FigureProps) => {
    const backgroundImage = `url(${figureTextures[color][name]})`;
    return (
        <div
            className={clsx("size-full bg-contain bg-no-repeat", className)}
            style={{ backgroundImage }}
        />
    );
};

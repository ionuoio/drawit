import React from "react"
import { Shape } from "react-konva"
import Konva from "konva"
import type { DiamondElement } from "./element";

//自定义diamond绘制api 并封装
type DiamondProps = {
    id: string,
    x: number,
    y: number,
    scaleX: number,
    scaleY: number,
    rotation: number,
    width: number,
    height: number,
    stroke?: string,
    draggable?: boolean
};

const DiamondShape: React.FC<DiamondProps> = ({
    id,
    x,
    y,
    width,
    height,
    scaleX,
    scaleY,
    rotation,
    stroke = "black",
    draggable = false,
}) => {
    return (
        <Shape
            id={id}
            x={x}
            y={y}
            width={width}
            height={height}
            scaleX={scaleX}
            scaleY={scaleY}
            rotation={rotation}
            stroke={stroke}
            draggable={draggable}
            sceneFunc={(ctx: Konva.Context, shape: Konva.Shape) => {
                ctx.beginPath();
                ctx.moveTo(width / 2, 0);
                ctx.lineTo(width, height / 2);
                ctx.lineTo(width / 2, height);
                ctx.lineTo(0, height / 2);
                ctx.closePath();

                ctx.fillStrokeShape(shape);
            }}
        />
    );
};

export function Diamond({ element, isSelected }: { element: DiamondElement, isSelected: boolean }) {
    return <DiamondShape
          id={element.id}
          x={element.x}
          y={element.y}
          scaleX={element.scaleX}
          scaleY={element.scaleY}
          rotation={element.rotation}
          width={element.width}
          height={element.height}
          stroke={element.stroke}
          draggable={isSelected}
        />
}
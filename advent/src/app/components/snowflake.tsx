"use client"
import { useState, useEffect } from "react";

import Image from "next/image";
import Snowflake from "@/../public/snowflake2.png"


interface SnowflakeProps {
    maxX: number;
    maxY: number;
    maxRotation?: number;
    minScaleMultiplier?: number;
    maxScaleMultiplier?: number;
}

const SnowflakeImage = ({ maxX, maxY, maxRotation = 90, minScaleMultiplier = 0.1, maxScaleMultiplier = 0.3 }: SnowflakeProps) => {
    const [snowflakeStyle, setSnowflakeStyle] = useState<React.CSSProperties | null>(null);

    useEffect(() => {
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;
        const randomRotation = Math.random() * maxRotation;
        const randomScaleMultiplier = Math.random() * (maxScaleMultiplier - minScaleMultiplier) + minScaleMultiplier;

        setSnowflakeStyle({
            position: "absolute",
            left: `${randomX}px`,
            top: `${randomY}px`,
            transform: `translate(-50%, -50%) rotate(${randomRotation}deg) scale(${randomScaleMultiplier})`,
            pointerEvents: "none",
        });

    }, [maxX, maxY, maxRotation, minScaleMultiplier, maxScaleMultiplier]);

    if (!snowflakeStyle) return null;

    return <Image style={snowflakeStyle} src={Snowflake} alt="Snowflake" />;
};

export default SnowflakeImage;

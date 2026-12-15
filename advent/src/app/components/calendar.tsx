"use client"

import React, { useState, useEffect, useRef } from "react";

import Door from "./door"
import SnowflakeImage from "./snowflake"
import { default_calendar_values } from "@/utils/data/default_values";

interface CalendarProps {
    doorQuantity?: number;
}

type Door = {
    dayIndex: number
    isOpen: boolean
}

type openDoors = Door[]

const Calendar = ({ doorQuantity = 25 }: CalendarProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [bounds, setBounds] = useState({ width: 0, height: 0 })

    const [isMounted, setIsMounted] = useState(false)
    const [openDoors, setOpenDoors] = useState<openDoors | null>()

    useEffect(() => {
        setIsMounted(true)
        try {
            const rawData = localStorage.getItem("openedDoors");
            const storedOpenDoors = rawData
                ? (JSON.parse(rawData) as openDoors)
                : default_calendar_values;

            setOpenDoors(storedOpenDoors)
        } catch (error) {
            console.error("Failed to fetch openedDoors from local storage: ", error);
            setOpenDoors(default_calendar_values);
        }
    }, []);

    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                setBounds({
                    width: containerRef.current.offsetWidth,
                    height: containerRef.current.offsetHeight
                });
            }
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, [isMounted]);

    useEffect(() => {
        if (openDoors) {
            localStorage.setItem("openedDoors", JSON.stringify(openDoors))
        }
    }, [openDoors]);

    const handleOpenDoor = (dayIndex: number) => {
        if (!openDoors) return;

        // verify all previous doors from this number is also open to open the door
        const areAllPrevDoorsOpen = openDoors
            .filter((door) => door.dayIndex < dayIndex)
            .every((door) => door.isOpen)

        // stop if prev doors closed
        if (!areAllPrevDoorsOpen) {
            return;
        }

        // update
        setOpenDoors((prevDoors) =>
            prevDoors
                ? prevDoors.map((door) =>
                        door.dayIndex === dayIndex ? { ...door, isOpen: true } : door
                    )
                : null
        );
    };

    const Doors: React.ReactNode[] = [];

    openDoors?.forEach((data, index) => {
        const day = index + 1;
        Doors.push(
            <Door index={day} isOpen={data.isOpen} key={day} onClick={() => handleOpenDoor(data.dayIndex)} />
        )
    })

    return (
        <div className="relative overflow-hidden bg-red-600 text-center p-10 pt-5 rounded-2xl" ref={containerRef}>
            <h1 className="text-3xl text-shadow-2xl text-black pb-5">Advent Calendar</h1>
            <button className="absolute top-5 right-5 z-50 p-1 px-2 rounded-lg border border-red-900 bg-red-700" onClick={() => setOpenDoors(default_calendar_values)}>
                Reset
            </button>
            <div className="grid grid-cols-4 gap-5 ">
                {Doors}
            </div>

            {bounds.width > 0 &&
                Array.from({ length: 20 }).map((_, index) => (
                <SnowflakeImage
                    key={index}
                    maxX={bounds.width}
                    maxY={bounds.height}
                />
            ))}
        </div>
    )
}

export default Calendar

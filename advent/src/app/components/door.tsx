

interface DoorProps {
    index: number;
    isOpen?: boolean;
    onClick: () => void;
}

const Door = ({ index, isOpen = false, onClick }: DoorProps) => {

    const isOpenStyles = `bg-white`
    const isClosedStyles = `bg-transparent`
    const christmasDayStyles = `col-span-4 h-10 sm:h-20 md:h-35`

    return (
        <div
            className={`${index === 25 ? christmasDayStyles : "w-10 h-10 sm:w-20 sm:h-20 md:w-35 md:h-35"} flex border-gray-500 border-2 items-center justify-center ${isOpen ? isOpenStyles : isClosedStyles} z-100 cursor-pointer`}
            onClick={onClick}
        >
            {isOpen ? (
                <p className="text-[0.45rem] sm:text-sm text-black">
                    {index === 25 ? "Merry Christmas!" : `${25 - index} Days until Christmas`}
                </p>
            ) : (
                <p className="text-black">{index}</p>
            )}
        </div>
    );
};

export default Door;

export default function Cell({
    rows,
    rowindex,
    cellindex,
    char,
    pairStatus,
    setCell,
    isLocked,
    lockControl
}) {
    const bgColor =
        pairStatus === 0 && !isLocked
            ? "bg-neutral-700"
            : pairStatus === 1
            ? "bg-amber-400"
            : pairStatus === 2
            ? "bg-green-500"
            : isLocked ? "bg-red-500" : "bg-neutral-700";
    return (
        <>
            <input
                autoComplete="off"
                type="text"
                maxLength={1}
                value={char}
                id="cell"
                onChange={(e) => {
                    let temp = [...rows];
                    const target = temp[rowindex][cellindex];
                    if (!target.locked) {
                        temp[rowindex][cellindex] = {
                            char: e.target.value.toUpperCase(),
                            pairStatus: target.pairStatus,
                        };
                        setCell(temp);

                        lockControl(rowindex);
                    }
                    e.target.select();
                }}
                onFocus={(e) => {
                    e.target.select();
                }}
                className={`cursor-default caret-transparent focus:outline-2 outline-blue-500 outline-offset-1 w-20 h-20 text-center font-bold text-5xl border-black text-white ${bgColor}`}
            />
        </>
    );
}

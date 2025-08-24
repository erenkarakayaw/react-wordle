import Cell from "./Cell";

export default function Row({ _Row, rowindex, setCell, rows, lockControl}) {



    return (
        <>
            <div className="flex gap-2">
                {_Row.map((item, index) => (
                    <Cell key={index} isLocked={item.locked} lockControl={lockControl} rows={rows} rowindex={rowindex} cellindex={index} char={item.char} pairStatus={item.pairStatus} setCell={setCell} />
                ))}
            </div>
        </>
    );
}

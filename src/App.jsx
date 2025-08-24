import { Bounce } from "react-toastify/unstyled";
import wordlist from "./assets/wordlist.json";
import Row from "./components/Row";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const word_list = wordlist.words;
const targetWord =
    word_list[Math.floor(Math.random() * word_list.length)].toUpperCase();

export default function App() {
    const [gameOver, setGameOver] = useState("hidden");

    const [rows, setRows] = useState([
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
        [
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
            {
                char: "",
                pairStatus: 0,
                locked: false,
            },
        ],
    ]);

    const lockControl = (rowIndex) => {
        const _rows = [...rows];
        let lockLength = 0;
        _rows[rowIndex].forEach((cell) => {
            if (cell.char) lockLength++;
        });
        if (lockLength === 5) {
            
            let paired = 0;
            _rows[rowIndex].forEach((cell, index) => {
                cell.locked = true;

                if (targetWord.includes(cell.char)) {
                    if (cell.char === targetWord[index]) {
                        cell.pairStatus = 2;
                        paired++;
                    } else cell.pairStatus = 1;
                }
            });

            setRows(_rows);

            let count = 0;
            _rows.forEach((cells) =>
                cells.forEach((cell) => (!cell.locked ? count++ : count))
            );

            if (count === 0 || paired === 5) {
                toast.info(`Game Over. Word is ${targetWord}`, {
                    position: "top-center",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "colored",
                    transition: Bounce,
                });
                setGameOver("");
            }
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="w-full h-lvh flex-col gap-2 flex justify-center items-center">
                <p className={"mb-5 text-white text-3xl " + gameOver}>
                    Word is <strong>{targetWord}</strong>
                </p>
                <button
                    className={`top-24 w-48 h-16 text-white bg-gray-500 cursor-pointer hover:brightness-90 ${gameOver}`}
                    onClick={() => {
                        location.reload();
                    }}
                >
                    RESTART GAME
                </button>
                <h1 className="text-4xl text-white font-bold">Wordle Clone</h1>
                <div className="my-5"></div>
                {rows.map((cells, index) => (
                    <Row
                        key={index}
                        _Row={cells}
                        rows={rows}
                        setCell={setRows}
                        rowindex={index}
                        lockControl={lockControl}
                    />
                ))}
            </div>
        </>
    );
}

import { Dashboard, FormatListBulleted } from "@mui/icons-material";
import { Button } from "@mui/material";
import React, { useState, useEffect, useRef } from "react";

const shapes = [
  [[1, 1, 1, 1]], // I
  [
    [1, 1],
    [1, 1],
  ], // O
  [
    [0, 1, 0],
    [1, 1, 1],
  ], // T
  [
    [1, 0, 0],
    [1, 1, 1],
  ], // L
  [
    [0, 0, 1],
    [1, 1, 1],
  ], // J
  [
    [1, 1, 0],
    [0, 1, 1],
  ], // S
  [
    [0, 1, 1],
    [1, 1, 0],
  ], // Z
];

const rows = 20;
const cols = 10;
const initialBoard = Array.from({ length: rows }, () => Array(cols).fill(0));

const randomShape = () => {
  const shape = shapes[Math.floor(Math.random() * shapes.length)];
  return {
    shape,
    x: Math.floor(cols / 2) - Math.ceil(shape[0].length / 2),
    y: 0,
  };
};

export const AdminAllSupportTickets = () => {
  const [board, setBoard] = useState(initialBoard);
  const [currentPiece, setCurrentPiece] = useState(randomShape());
  const [gameOver, setGameOver] = useState(false);

  const movePiece = (dx, dy) => {
    setCurrentPiece((prev) => {
      const newPiece = { ...prev, x: prev.x + dx, y: prev.y + dy };
      if (!collides(newPiece)) {
        return newPiece;
      } else if (dy > 0) {
        mergePiece(prev);
        setCurrentPiece(randomShape());
        if (collides(newPiece)) setGameOver(false);
      }
      return prev;
    });
  };

  const rotatePiece = () => {
    setCurrentPiece((prev) => {
      const newShape = prev.shape[0].map((_, i) =>
        prev.shape.map((row) => row[i]).reverse()
      );
      const newPiece = { ...prev, shape: newShape };
      if (!collides(newPiece)) return newPiece;
      return prev;
    });
  };

  const collides = (piece) => {
    return piece.shape.some((row, y) =>
      row.some(
        (cell, x) =>
          cell && (board[piece.y + y] && board[piece.y + y][piece.x + x]) !== 0
      )
    );
  };

  const mergePiece = (piece) => {
    setBoard((prev) => {
      const newBoard = prev.map((row) => row.slice());
      piece.shape.forEach((row, y) => {
        row.forEach((cell, x) => {
          if (cell) newBoard[piece.y + y][piece.x + x] = cell;
        });
      });
      return newBoard;
    });
    clearLines();
  };

  const clearLines = () => {
    setBoard((prev) => {
      return prev.reduce((newBoard, row) => {
        if (row.every((cell) => cell !== 0)) {
          newBoard.unshift(Array(cols).fill(0));
        } else {
          newBoard.push(row);
        }
        return newBoard;
      }, []);
    });
  };

  useEffect(() => {
    if (gameOver) return;
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowLeft":
          movePiece(-1, 0);
          break;
        case "ArrowRight":
          movePiece(1, 0);
          break;
        case "ArrowDown":
          movePiece(0, 1);
          break;
        case "ArrowUp":
          rotatePiece();
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameOver]);

  useInterval(() => {
    if (!gameOver) movePiece(0, 1);
  }, 500);

  return (
    // <div style={{ textAlign: "center" }}>
    //   <h1>Tetris</h1>
    //   {gameOver ? (
    //     <>
    //       <h2>Game Over</h2>

    //       <Button
    //         onClick={() => {
    //           setGameOver(false);
    //         }}
    //         startIcon={<Dashboard />}
    //         variant="contained"
    //       ></Button>
    //     </>
    //   ) : (
    //     <div
    //       style={{
    //         display: "grid",
    //         gridTemplateRows: `repeat(${rows}, 20px)`,
    //         gridTemplateColumns: `repeat(${cols}, 20px)`,
    //         gap: "1px",
    //         margin: "20px auto",
    //         width: "fit-content",
    //         border: "2px solid #000",
    //       }}
    //     >
    //       {board.map((row, y) =>
    //         row.map((cell, x) => (
    //           <div
    //             key={`${y}-${x}`}
    //             style={{
    //               width: "20px",
    //               height: "20px",
    //               backgroundColor:
    //                 cell ||
    //                 (currentPiece.shape[y - currentPiece.y] &&
    //                   currentPiece.shape[y - currentPiece.y][
    //                     x - currentPiece.x
    //                   ])
    //                   ? "#333"
    //                   : "#fff",
    //             }}
    //           />
    //         ))
    //       )}
    //     </div>
    //   )}
    // </div>

    <div style={{ textAlign: "center" }}> </div>
  );
};

// Custom hook for setInterval with hooks
function useInterval(callback, delay) {
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

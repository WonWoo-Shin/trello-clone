import { useEffect, useRef, useState } from "react";

import { useBoardStore } from "../store/useBoardStore";
import {
  BoardHandle,
  BoardTitleArea,
  BoardTextarea,
  BoardTitle,
  CardCount,
  BoardTitleButton,
  BoardActionButton,
  BoardActionArea,
} from "../style/style";
import { BoardId, BoardName } from "../type";
import { BoardActionMenu } from "./BoardActionMenu";

interface IBoardTitleProps {
  boardId: BoardId;
  boardName: BoardName;
  boardHandle: React.RefObject<HTMLDivElement>;
  cardCount: number;
}

export const BoardHeader = ({
  boardId,
  boardName,
  boardHandle,
  cardCount,
}: IBoardTitleProps) => {
  const [isShow, setIsShow] = useState(false);
  const toggleShow = () => setIsShow((curr) => !curr);

  const [text, setText] = useState(boardName);

  const editBoardName = useBoardStore((state) => state.editBoardName);
  const deleteBoard = useBoardStore((state) => state.deleteBoard);

  const editBoardNameSubmit = () => {
    toggleShow();

    if (text === boardName) return;

    if (text === "") {
      setText(boardName);
      return;
    }

    editBoardName(boardId, text);
  };

  const [isActionMenuShow, setIsActionMenuShow] = useState(false);
  const [actionMenuPosition, setActionMenuPosition] = useState({
    top: 0,
    left: 0,
  });

  const actionMenuButtonRef = useRef<HTMLButtonElement>(null);
  const openBoardActionMenu = () => {
    if (!isActionMenuShow && actionMenuButtonRef.current) {
      const rect = actionMenuButtonRef.current.getBoundingClientRect();
      setActionMenuPosition({ top: rect.bottom + 8, left: rect.left });
    }
    setIsActionMenuShow((prev) => !prev);
  };

  return (
    <BoardHandle ref={boardHandle}>
      <BoardTitleArea>
        {isShow ? (
          <BoardTextarea
            value={text}
            onChange={(event) => setText(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                editBoardNameSubmit();
              }
            }}
            onBlur={editBoardNameSubmit}
            autoFocus
            onFocus={(event) => event.currentTarget.select()}
          />
        ) : (
          <BoardTitle>
            <BoardTitleButton type="button" onClick={toggleShow}>
              <span>{boardName}</span>
            </BoardTitleButton>
          </BoardTitle>
        )}
      </BoardTitleArea>
      <CardCount>
        <span>{cardCount}</span>
      </CardCount>
      <BoardActionButton
        ref={actionMenuButtonRef}
        onClick={openBoardActionMenu}
        aria-label="보드 액션"
      >
        <svg fill="none" viewBox="0 0 16 16" role="presentation">
          <path
            fill="currentcolor"
            fillRule="evenodd"
            d="M0 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0m6.5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0M13 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0"
            clipRule="evenodd"
          ></path>
        </svg>
      </BoardActionButton>
      {isActionMenuShow && (
        <BoardActionMenu
          setIsActionMenuShow={setIsActionMenuShow}
          actionMenuPosition={actionMenuPosition}
          actionMenuButtonRef={actionMenuButtonRef}
        />
      )}
    </BoardHandle>
  );
};

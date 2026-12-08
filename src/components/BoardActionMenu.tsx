import { createPortal } from "react-dom";
import {
  ActionItemStyle,
  ActionItems,
  BoardActionMenuCloseButton,
  BoardActionMenuContainer,
  BoardActionMenuHeader,
  BoardActionMenuSection,
  BoardActionMenuTitle,
} from "../style/style";
import { useEffect, useRef, useState } from "react";
import { ActionItem } from "./ActionItem";

interface IProps {
  setIsActionMenuShow: React.Dispatch<React.SetStateAction<boolean>>;
  actionMenuPosition: {
    top: number;
    left: number;
  };
  actionMenuButtonRef: React.RefObject<HTMLButtonElement>;
}

export const BoardActionMenu = ({
  setIsActionMenuShow,
  actionMenuPosition,
  actionMenuButtonRef,
}: IProps) => {
  const rootPortal = document.getElementById("root-portal");
  if (!rootPortal) return null;

  const actionMenuContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const clickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isClickMenu = actionMenuContainerRef.current?.contains(target);
      const isClickButton = actionMenuButtonRef.current?.contains(target);

      if (!isClickMenu && !isClickButton) {
        setIsActionMenuShow(false);
      }
    };

    const dragStart = () => setIsActionMenuShow(false);

    document.addEventListener("mouseup", clickOutside);
    document.addEventListener("dragstart", dragStart);

    return () => {
      document.removeEventListener("mouseup", clickOutside);
      document.removeEventListener("dragstart", dragStart);
    };
  }, [setIsActionMenuShow, actionMenuContainerRef, actionMenuButtonRef]);

  const [menuLocation, setMenuLocation] = useState({
    top: actionMenuPosition.top,
    left: actionMenuPosition.left,
  });

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;

      const menuWidth = actionMenuContainerRef.current?.offsetWidth ?? 0;
      const menuHeight = actionMenuContainerRef.current?.offsetHeight ?? 0;

      const screenMargin = 5;
      const topMargin = 52;
      const leftMargin = 304;

      setMenuLocation({
        top: Math.max(
          topMargin,
          Math.min(
            actionMenuPosition.top,
            screenHeight - menuHeight - screenMargin,
          ),
        ),
        left: Math.max(
          screenMargin,
          actionMenuPosition.left - leftMargin,
          Math.min(
            actionMenuPosition.left,
            screenWidth - menuWidth - screenMargin,
          ),
        ),
      });
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [actionMenuPosition.top, actionMenuPosition.left]);

  return createPortal(
    <BoardActionMenuSection
      style={{
        inset: `${menuLocation.top}px auto auto ${menuLocation.left}px`,
      }}
    >
      <BoardActionMenuContainer ref={actionMenuContainerRef}>
        <BoardActionMenuHeader>
          <BoardActionMenuTitle>List actions</BoardActionMenuTitle>
          <BoardActionMenuCloseButton
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setIsActionMenuShow(false)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12Z"
                fill="currentColor"
              ></path>
            </svg>
          </BoardActionMenuCloseButton>
        </BoardActionMenuHeader>
        <ActionItems>
          <ActionItem
            onClick={() => {
              console.log("add card");
            }}
            label="Add Card"
          />
          <ActionItem
            onClick={() => {
              console.log("archive list");
            }}
            label="Archive this list"
          />
        </ActionItems>
      </BoardActionMenuContainer>
    </BoardActionMenuSection>,
    rootPortal,
  );
};

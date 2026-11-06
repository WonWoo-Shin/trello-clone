import { createPortal } from "react-dom";
import { BoardActionMenuSection } from "../style/style";

export const BoardActionMenu = () => {
  const rootPortal = document.getElementById("root-portal");
  if (!rootPortal) return null;

  return createPortal(
    <BoardActionMenuSection></BoardActionMenuSection>,
    rootPortal,
  );
};

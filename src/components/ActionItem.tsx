import { ActionItemStyle } from "../style/style";

interface IProps {
  onClick: () => void;
  label: string;
}

export const ActionItem = ({ onClick, label }: IProps) => {
  return (
    <ActionItemStyle>
      <button type="button" onClick={onClick}>
        <span>{label}</span>
      </button>
    </ActionItemStyle>
  );
};

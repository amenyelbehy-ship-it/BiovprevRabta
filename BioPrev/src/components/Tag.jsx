import { equipStatus } from "../utils.js";

export const Tag = ({ cls, children, style }) => (
  <span className={`tag ${cls}`} style={style}>{children}</span>
);

export const StatusTag = ({ e }) => {
  const [cls, label] = equipStatus(e);
  return <Tag cls={cls}>{label}</Tag>;
};

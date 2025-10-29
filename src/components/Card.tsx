import { FC, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

export const Card: FC<Props> = ({ children, className }) => (
  <div className={`card ${className}`}>{children}</div>
);

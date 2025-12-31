import { LuLoaderCircle } from "react-icons/lu";

type LoaderProps = {
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
};

export const Loader = ({ size, className = "", style = {} }: LoaderProps) => {
  return (
    <LuLoaderCircle
      size={size}
      className={`${className} animate-spin`}
      style={style}
    />
  );
};

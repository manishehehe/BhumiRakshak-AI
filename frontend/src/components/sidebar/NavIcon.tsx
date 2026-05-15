type NavIconProps = {
  active: boolean;
};

export const NavIcon = ({ active }: NavIconProps): JSX.Element => {
  return (
    <span
      className={[
        "flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-semibold",
        active ? "bg-surface text-primary" : "bg-light-green text-primary",
      ].join(" ")}
    >
      =
    </span>
  );
};

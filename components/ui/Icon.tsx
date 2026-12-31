const paths = {
  left: "M12.5 4l-6 6 6 6",
  right: "M7.5 4l6 6-6 6",
  pause: "M7 4.5v11M13 4.5v11",
  play: "M7 4l8 6-8 6z",
  download: "M10 3v10M5.5 9l4.5 4.5L14.5 9M4 17h12",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

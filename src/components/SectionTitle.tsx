interface Props {
  children: string;
}

/** Section heading styled as a dark pill with corner brackets (as reference). */
export function SectionTitle({ children }: Props) {
  return (
    <div className="card-title">
      <span className="corner top left" />
      <span className="corner top right" />
      <span className="corner bottom left" />
      <span className="corner bottom right" />
      {children}
    </div>
  );
}

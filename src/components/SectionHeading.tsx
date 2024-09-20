import { SectionHeadingProps } from "@/types/type";

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  strong,
  span,
  bold,
  description,
  headingClassName = "",
}) => {
  return (
    <div className="w-full flex flex-col gap-4">
      <h2 className={`text-2xl lg:text-[2rem]/[2.5rem] capitalize font-normal text-black-primary ${headingClassName}`}>
        {title}{" "}
        {strong && <strong className="text-blue-primary">{strong}</strong>}{" "}
        {span && <span className="text-blue-primary">{span}</span>}{" "}
        {bold && <b className="text-blue-primary">{bold}</b>}{" "}
      </h2>

      {description && (
        <p className="text-base font-normal text-black-primary text-center mt-4">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

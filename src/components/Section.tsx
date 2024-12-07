interface Props {
  className?: string;
  children: React.ReactNode;
  id?: string;
  lgPy?: string
}

const Section: React.FC<Props> = ({ className = "", children, id, lgPy }) => {
  return (
    <section className={`${className} ${lgPy ? lgPy : "lg:py-10"} py-5`} id={id}>
      {children}
    </section>
  );
};

export default Section;

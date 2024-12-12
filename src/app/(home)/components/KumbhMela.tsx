import { TwoColGridCard } from "@/components";
import { TwoColCardprops } from "@/types/type";

const KumbhMela: React.FC<TwoColCardprops> = ({
  title,
  description,
  description2,
  strong,
  image,
}) => {
  return (
    <TwoColGridCard {...{ title, strong, description, description2,image }} />
  );
};

export default KumbhMela;

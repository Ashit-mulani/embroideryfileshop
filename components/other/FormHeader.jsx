import { name } from "@/utils/const";

const FormHeader = () => {
  return (
    <div className="flex items-center gap-2">
      <h1 className="SSN text-xl font-medium">Welcome to {name}</h1>
    </div>
  );
};

export default FormHeader;

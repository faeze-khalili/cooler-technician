import { LoadingProvider } from "./context/LoadingContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";

const Providers = ({ children }) => {
  return (
    <LoadingProvider>
      <FormProvider>
        <RepairProvider>{children}</RepairProvider>
      </FormProvider>
    </LoadingProvider>
  );
};

export default Providers;

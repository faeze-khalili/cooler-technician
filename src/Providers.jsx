import { AuthProvider } from "./context/AuthContext";
import { LoadingProvider } from "./context/LoadingContext";
import { DashboardProvider } from "./context/DashboardContext";
import { OrdersProvider } from "./context/OrdersContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";

const Providers = ({ children }) => {
  return (
    <LoadingProvider>
      <AuthProvider>
        <DashboardProvider>
          <OrdersProvider>
            <FormProvider>
              <RepairProvider>{children}</RepairProvider>
            </FormProvider>
          </OrdersProvider>
        </DashboardProvider>
      </AuthProvider>
    </LoadingProvider>
  );
};

export default Providers;

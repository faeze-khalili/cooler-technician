import { AuthProvider } from "./context/AuthContext";
import { LoadingProvider } from "./context/LoadingContext";
import { DashboardProvider } from "./context/DashboardContext";
import { OrdersProvider } from "./context/OrdersContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";
import { CustomerDashboardProvider } from "./context/CustomerDashboardContext";
import { InventoryProvider } from "./context/InventoryContext";

const Providers = ({ children }) => {
  return (
    <LoadingProvider>
      <AuthProvider>
        <DashboardProvider>
          <OrdersProvider>
            <InventoryProvider>
              <FormProvider>
                <RepairProvider>
                  <CustomerDashboardProvider>
                    {children}
                  </CustomerDashboardProvider>
                </RepairProvider>
              </FormProvider>
            </InventoryProvider>
          </OrdersProvider>
        </DashboardProvider>
      </AuthProvider>
    </LoadingProvider>
  );
};

export default Providers;

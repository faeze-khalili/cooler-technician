import { AuthProvider } from "./context/AuthContext";
import { LoadingProvider } from "./context/LoadingContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";
import { CustomerDashboardProvider } from "./context/CustomerDashboardContext";

const Providers = ({ children }) => {
  return (
    <LoadingProvider>
      <AuthProvider>
       
        
            
              <FormProvider>
                <RepairProvider>
                  <CustomerDashboardProvider>
                    {children}
                  </CustomerDashboardProvider>
                </RepairProvider>
              </FormProvider>
            
          
        
      </AuthProvider>
    </LoadingProvider>
  );
};

export default Providers;

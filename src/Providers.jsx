import { AuthProvider } from "./context/AuthContext";
import { LoadingProvider } from "./context/LoadingContext";
import { FormProvider } from "./context/FormContext";
import { RepairProvider } from "./context/RepairContext";

const Providers = ({ children }) => {
  return (
    <LoadingProvider>
      <AuthProvider>
       
        
            
              <FormProvider>
                <RepairProvider>
                 
                    {children}
                 
                </RepairProvider>
              </FormProvider>
            
          
        
      </AuthProvider>
    </LoadingProvider>
  );
};

export default Providers;

import { ReactQueryProvider } from "./react-query";
import { ThemeProvider } from "./theme-provider";

interface RootProviderProps {
    children: React.ReactNode;
}


const RootProvider = ({ children }: RootProviderProps) => {
  return (
    <ReactQueryProvider>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            {children}
        </ThemeProvider>
    </ReactQueryProvider>
  )
}

export default RootProvider
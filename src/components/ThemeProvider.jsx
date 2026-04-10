import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { useEffect, useState } from 'react';
export function ThemeProvider({ children, disableTransitionOnChange = true, ...props }) {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);
    useEffect(() => {
        if (!disableTransitionOnChange || !isMounted)
            return;
        const root = window.document.documentElement;
        root.classList.add('[&_*]:!transition-none');
        const timeout = window.setTimeout(() => {
            root.classList.remove('[&_*]:!transition-none');
        }, 1);
        return () => window.clearTimeout(timeout);
    }, [disableTransitionOnChange, isMounted]);
    return (<NextThemesProvider {...props} attribute="class">
      {children}
    </NextThemesProvider>);
}

import { CircleCheck, Info, Loader2, OctagonX, TriangleAlert } from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { useTheme } from '@/lib/theme';

/**
 * Toasts slide in from the top-right and stack (Section 9.6).
 * Toast copy must repeat the button's words: "Publish notes" → "Notes published".
 */
function Toaster(props: ToasterProps) {
  const { theme } = useTheme();
  return (
    <Sonner
      theme={theme}
      position="top-right"
      gap={10}
      offset={20}
      visibleToasts={4}
      icons={{
        success: <CircleCheck className="size-[18px] text-success" />,
        info: <Info className="size-[18px] text-cobalt" />,
        warning: <TriangleAlert className="size-[18px] text-warning" />,
        error: <OctagonX className="size-[18px] text-danger" />,
        loading: <Loader2 className="size-[18px] animate-spin text-slate" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            'font-sans !bg-raised !text-ink !border !border-mist !rounded-lg !shadow-float !gap-3 !px-4 !py-3.5',
          title: '!text-sm !font-medium',
          description: '!text-sm !text-slate',
          actionButton: '!bg-cobalt !text-cobalt-foreground !rounded-md !font-medium',
          cancelButton: '!bg-subtle !text-ink !rounded-md',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };

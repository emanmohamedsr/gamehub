import BackButton from "@/features/games/components/ui/BackButton";

interface LayoutProps {
  children: React.ReactNode;
}

const layout = ({ children }: LayoutProps) => {
  return (
    <div>
      <BackButton />
      {children}
    </div>
  )
}

export default layout
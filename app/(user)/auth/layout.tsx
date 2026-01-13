export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex w-full items-start justify-center p-2 pt-12">
        {children}
      </div>
    </>
  );
}

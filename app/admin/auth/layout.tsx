export default function AdminAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="p-2 pt-8 flex items-start justify-center w-full">
        {children}
      </div>
    </>
  );
}

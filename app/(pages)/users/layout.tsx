export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='max-w-3xl mx-auto'>
      {' '}
      <h1 style={{ color: 'red' }}> This is A User Route </h1>
      {children}
    </div>
  );
}

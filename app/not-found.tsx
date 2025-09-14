export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '10rem 50px' }}>
      <h1 style={{ fontSize: '3rem', color: '#fff', fontWeight: 'bold' }}>
        404 - Page Not Found
      </h1>
      <p style={{ fontSize: '1.2rem', padding: '5rem' }}>
        Oops! <br /> The page you are looking for does not exist.
      </p>
      <a href='/' style={{ color: '#42ffca', textDecoration: 'underline' }}>
        Go back to Home
      </a>
    </div>
  );
}

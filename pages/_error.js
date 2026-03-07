export default function ErrorPage({ statusCode }) {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Bir hata oluştu</h1>
      <p>Durum kodu: {statusCode || 500}</p>
    </main>
  )
}

ErrorPage.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}

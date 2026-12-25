export default function Logo() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/jovinka-logo.png"
        alt="Jovinka"
        width={180}
        height={60}
        style={{
          display: 'block',
          maxWidth: '180px',
          maxHeight: '60px',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
        }}
      />
    </div>
  )
}
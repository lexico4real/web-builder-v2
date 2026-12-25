import Image from 'next/image'

export default function Icon() {
  return (
    <Image
      src="/jovinka-icon.svg"
      alt="Jovinka"
      width={32}
      height={32}
      style={{
        display: 'block',
        width: '32px',
        height: '32px',
        objectFit: 'contain',
      }}
    />
  )
}
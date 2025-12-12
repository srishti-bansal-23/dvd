interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  color?: string
}

export default function MetricCard({ title, value, subtitle, color = '#007AFF' }: MetricCardProps) {
  return (
    <div style={{
      background: '#ffffff',
      borderRadius: '18px',
      padding: '24px',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'default'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
      e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 0, 0, 0.18)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0) scale(1)'
      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)'
    }}
    >
      <div style={{
        fontSize: '13px',
        fontWeight: 400,
        color: '#86868b',
        marginBottom: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        {title}
      </div>
      <div style={{
        fontSize: '40px',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        color: color,
        marginBottom: '4px',
        lineHeight: '1.1'
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '15px',
        fontWeight: 400,
        color: '#86868b'
      }}>
        {subtitle}
      </div>
    </div>
  )
}


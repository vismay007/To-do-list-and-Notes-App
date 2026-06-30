function SectionCard({ title, description, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </section>
  )
}

export default SectionCard

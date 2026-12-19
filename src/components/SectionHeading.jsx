function SectionHeading({ number, eyebrow, title, id }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">
          <span>
            {number && <span className="section-number">{number}.</span>}
            {number ? ' ' : ''}
            {eyebrow}
          </span>
        </p>
        <h2 id={id}>{title}</h2>
      </div>
    </div>
  )
}

export default SectionHeading

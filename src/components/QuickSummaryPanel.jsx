import { motion } from 'framer-motion'

function QuickSummaryPanel({ id, summary, expanded, reduceMotion }) {
  return (
    <motion.div
      id={id}
      className="quick-summary-panel"
      initial={false}
      animate={expanded
        ? { height: 'auto', opacity: 1, marginTop: 10 }
        : { height: 0, opacity: 0, marginTop: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeInOut' }}
      aria-hidden={!expanded}
      style={{ overflow: 'hidden' }}
    >
      <div className="quick-summary-panel-content">
        <ul className="quick-summary-list">
          {summary.map(({ label, text }) => (
            <li key={label}>
              <strong>{label}:</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default QuickSummaryPanel

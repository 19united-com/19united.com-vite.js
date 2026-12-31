const Card = ({ title, children }) => (
  <div className="card"><h3 className="text-lg font-semibold">{title}</h3><div>{children}</div></div>
)

export default Card

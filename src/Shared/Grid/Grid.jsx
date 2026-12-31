const Grid = ({ cols = 'md:grid-cols-2', children }) => <div className={`items-stretch grid  gap-4 ${cols}`}>{children}</div>

export default Grid

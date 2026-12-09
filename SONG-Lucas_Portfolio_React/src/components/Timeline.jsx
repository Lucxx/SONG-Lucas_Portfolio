export default function Timeline({ items }) {
    return (
        <div className="timeline">
            {items.map(item => (
                <div className="timeline-item" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    );
}

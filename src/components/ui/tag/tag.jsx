import "./tag.css";

export default function Tag(props) {
    return (
        <div className="tag-container">
            <span className="caption tag">{props.children}</span>
        </div>
    );
}
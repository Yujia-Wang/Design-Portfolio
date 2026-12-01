import "./twoColumnContainer.css";

export default function TwoColumnContainer(props) {
    return (
        <div className="two-column-container">
            {props.children}
        </div>
    );
};

TwoColumnContainer.Left = function ({ children }) {
    return <div className="two-column-left">{children}</div>;
};

TwoColumnContainer.Right = function ({ children }) {
    return <div className="two-column-right">{children}</div>;
};
import "./PageHeader.css";
export default function PageHeader({ title, description, actions }) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">SHAYAKA STORE ADMIN</p>
        <h1>{title}</h1>
        <p className="subheading">{description}</p>
      </div>
      {actions && <div className="heading-actions">{actions}</div>}
    </div>
  );
}

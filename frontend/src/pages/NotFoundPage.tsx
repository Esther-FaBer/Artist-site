import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page not found");
  return (
    <div className="content-column" style={{ paddingTop: 56 }}>
      <p>
        This page doesn't exist. <Link to="/">Return home</Link>.
      </p>
    </div>
  );
}

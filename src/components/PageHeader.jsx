import { Link } from "react-router-dom";
import "../css/page_header.css";

export default function PageHeader({ title, name }) {
  return (
    <div className="page-header py-5">
      <div className="container">
        <div className="row text-center">
          <div className="col-12">
            <h2 className="page-title">{title}</h2>
          </div>

          <div className="col-12 mt-2">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  {name}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

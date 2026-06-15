import React from "react";
import classnames from "classnames";

interface Props {
  currentPage: number;
  perPage: number;
  total: number;
  links: any[];
  onPageChange: (page: number) => void;
}

const ServerPagination = ({ currentPage, perPage, total, links, onPageChange }: Props) => {

  const handlePageClick = (url: string | null) => {
    if (!url) return;

    const params = new URLSearchParams(url.split("?")[1]);
    const page = params.get("page");

    if (page) onPageChange(parseInt(page));
  };

  return (
    <div className="d-flex align-items-center justify-content-between mt-4 pt-2 flex-wrap gap-2">

      <div className="text-muted fs-13">
        Showing{" "}
        <span className="fw-semibold text-body">
          {(currentPage - 1) * perPage + 1}–
          {Math.min(currentPage * perPage, total)}
        </span>{" "}
        of <span className="fw-semibold text-body">{total}</span> results
      </div>

      <ul className="pagination pagination-separated mb-0 gap-1">

        {links.map((link: any, index: number) => (
          <li
            key={index}
            className={classnames("page-item", {
              active: link.active,
              disabled: !link.url
            })}
          >
            <button
              className="page-link"
              dangerouslySetInnerHTML={{ __html: link.label }}
              onClick={() => handlePageClick(link.url)}
            />
          </li>
        ))}

      </ul>

    </div>
  );
};

export default ServerPagination;
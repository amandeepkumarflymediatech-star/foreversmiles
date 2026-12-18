"use client";

import React from "react";

export function AdminPagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}: {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(totalItems, safePage * pageSize);

  if (totalItems === 0) return null;

  // Compute compact page window (up to 5 page numbers)
  const pages: number[] = [];
  let startPage = Math.max(1, safePage - 2);
  const endPage = Math.min(totalPages, startPage + 4);
  startPage = Math.max(1, endPage - 4);
  for (let p = startPage; p <= endPage; p++) {
    pages.push(p);
  }

  return (
    <div className="fs-admin-pagination" role="navigation" aria-label="Pagination">
      <span className="fs-admin-pagination-info">
        Showing {startIdx}–{endIdx} of {totalItems}
      </span>

      {totalPages > 1 && (
        <div className="fs-admin-pagination-controls">
          <button
            type="button"
            className="fs-admin-page-btn"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
          >
            <i className="fas fa-chevron-left" />
          </button>

          {startPage > 1 && (
            <>
              <button
                type="button"
                className="fs-admin-page-btn"
                onClick={() => onPageChange(1)}
              >
                1
              </button>
              {startPage > 2 && <span className="fs-admin-page-ellipsis">…</span>}
            </>
          )}

          {pages.map((p) => (
            <button
              key={p}
              type="button"
              className={`fs-admin-page-btn${p === safePage ? " active" : ""}`}
              onClick={() => onPageChange(p)}
              aria-current={p === safePage ? "page" : undefined}
            >
              {p}
            </button>
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <span className="fs-admin-page-ellipsis">…</span>
              )}
              <button
                type="button"
                className="fs-admin-page-btn"
                onClick={() => onPageChange(totalPages)}
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            type="button"
            className="fs-admin-page-btn"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
          >
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      )}
    </div>
  );
}

import ReactPagination from "react-js-pagination";

type PaginationProps = {
  activePage: number;
  itemsCountPerPage: number;
  totalItemsCount: number;
  handlePageChange: (pageNumber: number) => void;
};

export default function Pagination({
  activePage,
  itemsCountPerPage,
  totalItemsCount,
  handlePageChange,
}: PaginationProps) {
  return (
    <ReactPagination
      activePage={activePage}
      itemsCountPerPage={itemsCountPerPage}
      totalItemsCount={totalItemsCount}
      pageRangeDisplayed={5}
      onChange={handlePageChange}
      innerClass="flex gap-2"
      itemClass="body3 px-3.5 py-1.5 text-foreground border border-subtle rounded-full cursor-pointer"
      activeClass="bg-secondary text-primary"
      nextPageText="›"
      prevPageText="‹"
      hideFirstLastPages
    />
  );
}

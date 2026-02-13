import Button from "./buttons/Button";

const Filters = ({
  filter,
  handleChangeFilter,
  getBackAllTodos,
  filterCompletedTodos,
  filterActiveTods,
}) => {
  return (
    <div className="filters">
      <Button
        className={`filter-btn ${filter === "all" ? "active" : ""}`}
        handleOnClick={() => {
          handleChangeFilter("all");
          getBackAllTodos();
        }}
      >
        All
      </Button>
      <Button
        className={`filter-btn ${filter === "active" ? "active" : ""}`}
        handleOnClick={() => {
          handleChangeFilter("active");
          filterActiveTods();
        }}
      >
        Active
      </Button>
      <Button
        className={`filter-btn ${filter === "completed" ? "active" : ""}`}
        handleOnClick={() => {
          handleChangeFilter("completed");
          filterCompletedTodos();
        }}
      >
        Completed
      </Button>
    </div>
  );
};

export default Filters;

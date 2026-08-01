export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType: type }),
    );
    event.dataTransfer.effectAllowed = "move";
    event.currentTarget.classList.add("opacity-70");
  };

  const onDragEnd = (event) => {
    event.currentTarget.classList.remove("opacity-70");
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className="
        group
        flex
        w-full
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-slate-700
        bg-slate-50
        p-3
        text-center
        cursor-grab
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:border-indigo-500
        hover:shadow-lg
        hover:shadow-indigo-500/20
        active:scale-95
      "
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-700 text-2xl transition-transform duration-200 group-hover:scale-110 ">
        {icon}
      </div>

      <span className="mt-3 text-sm font-semibold text-slate-800">{label}</span>

    </div>
  );
};

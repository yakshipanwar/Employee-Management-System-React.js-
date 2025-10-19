function CompleteTask({data}) {
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded">{data.category}</h3>
        <h4>{data.taskDate}</h4>
      </div>
      <h2 className="text-2xl mt-5 font-semibold">{data.taskTitle}</h2>
      <h4 className="text-sm">
        {data.taskDescription}
      </h4>
      <div className="mt-2">
        <button className="bg-green-500 py-1 px-2 text-sm">Completed</button>
      </div>
    </div>
  );
}

export default CompleteTask;

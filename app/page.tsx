import { addTask } from "./lib/actions/actions";
import prisma from "./lib/db";

export default async function Home() {

  const task = await prisma.task.findMany();
  console.log("🚀 ~ Home ~ task:", task)
  
  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <p className="font-bold">
        A simple application to update how the postgres works when running on
        docker and a way to use it using nextjs app
      </p>
      <div className="w-full flex flex-row gap-2">
        <form action={addTask}>
          <input
            type="text"
            className="w-full border-3 border-solid rounded-md"
            placeholder="add task.."
            name="task"
          />
          <button
            type="submit"
            className="border-2 border-solid px-5 rounded-md"
          >
            Submit
          </button>
        </form>
      </div>

      <div>
        <ul className="list-disc">
          {task?.map((item, i) => {
            return (
              <li key={item.id + i}>
                <div className="flex flex-row justify-item-start">
                  <p>
                    {item.task} | {item.status}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

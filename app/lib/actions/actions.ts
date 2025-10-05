"use server";
import { revalidatePath } from "next/cache";
import prisma from "../db";

export async function addTask(formData: FormData) {
  const task = formData.get("task");
  await prisma.task.create({
    data: {
      task: task as string,
      status: "open",
    },
  });
  console.log("🚀 ~ addTask ~ task:", task);
  revalidatePath('/')
}

import type { Scheduler, SchedulerTaskFn } from "./CreateScheduler-types";

const MAX_TASK_RUNS_PER_FLUSH = 1000;
const WARN_TASK_RUNS_PER_FLUSH = MAX_TASK_RUNS_PER_FLUSH / 2;

/*
 * Creates a task queue that runs in one microtask: queue adds a task (once, however often it's queued) and schedules
 * the flush, flush runs the queued tasks until none is left, including the ones queued by a running task. A task that
 * throws is reported without stopping the others. A flush warns at half of its task run limit, and past the limit it
 * drops the remaining tasks with a warning, so tasks queueing each other can't loop forever.
 */
export const createScheduler = (): Scheduler => {
  const tasks = new Set<SchedulerTaskFn>();

  let isQueued = false;
  let isFlushing = false;

  const flush = () => {
    isQueued = false;

    if (isFlushing) {
      return;
    }

    isFlushing = true;

    let taskRuns = 0;

    while (tasks.size > 0) {
      if (taskRuns === WARN_TASK_RUNS_PER_FLUSH) {
        console.warn(
          `Scheduler: ${taskRuns} task runs in one flush, the limit is ${MAX_TASK_RUNS_PER_FLUSH}.`,
        );
      }

      if (taskRuns === MAX_TASK_RUNS_PER_FLUSH) {
        tasks.clear();
        console.warn(
          `Scheduler: the flush reached ${MAX_TASK_RUNS_PER_FLUSH} task runs, the remaining tasks are dropped.`,
        );
        break;
      }

      const [task] = tasks;

      tasks.delete(task);
      taskRuns++;

      try {
        task();
      } catch (error) {
        reportError(error);
      }
    }

    isFlushing = false;
  };

  const scheduler: Scheduler = {
    queue(task) {
      tasks.add(task);

      if (isQueued || isFlushing) {
        return;
      }

      isQueued = true;

      queueMicrotask(() => {
        flush();
      });
    },

    flush() {
      flush();
    },
  };

  return scheduler;
};

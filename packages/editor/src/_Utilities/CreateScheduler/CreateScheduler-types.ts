export type SchedulerTaskFn = () => void;

export interface Scheduler {
  queue(task: SchedulerTaskFn): void;
  flush(): void;
}

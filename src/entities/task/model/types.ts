export type Task = {
  id: number;
  title: string;
  completed: boolean;
  userId?: number; // опционально, так как приходит с сервера
};

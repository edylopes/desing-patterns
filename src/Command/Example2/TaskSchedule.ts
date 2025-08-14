import { Command } from './Commnad';

//Invoker

export class TaskSchedule {
    private queue: Queue[] = [];

    schedule(command: Command, delay: number): void {
        if (command) this.queue.push({ command, delay });
    }

    run(): void {
        for (let task of this.queue) {
            setTimeout(() => {
                task.command.execute();
            }, task.delay);
        }
    }
}

type Queue = {
    command: Command;
    delay: number;
};

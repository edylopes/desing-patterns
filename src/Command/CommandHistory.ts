import { Command } from './commands';

export class CommandHistory {
    private history: Command[] = [];

    push(command: Command): void {
        this.history.push(command);
    }

    pop(): Command | undefined {
        return this.history.pop();
    }

    get isEmpty(): boolean {
        return this.history.length === 0;
    }
}
